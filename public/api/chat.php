<?php
/**
 * GP Guide AI Backend Endpoint for Hostinger (PHP 8+ with cURL)
 *
 * Security & Architecture:
 * - Reads GROQ_API_KEY and GROQ_MODEL strictly on the server side
 * - Enforces CORS / Origin checks, payload size limits, and input validation
 * - Enforces sliding-window per-IP rate limiting
 * - Applies multi-layer prompt injection & topic restrictions
 * - Loads verified Global Partners knowledge from protected gp-knowledge.json
 * - Calls Groq Chat Completions API with strict timeout & response validation
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate');

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_GROQ_MODEL = 'openai/gpt-oss-20b';
const MAX_BODY_BYTES = 16384; // 16 KB
const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_ITEMS = 6;
const MAX_HISTORY_ITEM_LENGTH = 1200;
const GROQ_TIMEOUT_SECONDS = 18;
const RATE_LIMIT_WINDOW_SECONDS = 60;
const RATE_LIMIT_MAX_PER_MIN = 15;

/**
 * Load server-side environment variables safely without exposing them to clients.
 */
function loadServerEnv(): array {
    $vars = [];

    $candidates = [
        dirname($_SERVER['DOCUMENT_ROOT'] ?? __DIR__) . '/.gp-env',
        dirname(__DIR__, 2) . '/.gp-env',
        dirname(__DIR__, 2) . '/.env.local',
        __DIR__ . '/.env',
    ];

    foreach ($candidates as $file) {
        if (!is_string($file) || !@is_file($file) || !@is_readable($file)) {
            continue;
        }
        $lines = @file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if (!is_array($lines)) {
            continue;
        }
        foreach ($lines as $rawLine) {
            $line = trim($rawLine);
            if ($line === '' || str_starts_with($line, '#')) {
                continue;
            }
            $eqPos = strpos($line, '=');
            if ($eqPos === false || $eqPos === 0) {
                continue;
            }
            $key = trim(substr($line, 0, $eqPos));
            $val = trim(substr($line, $eqPos + 1));
            if (
                (str_starts_with($val, '"') && str_ends_with($val, '"')) ||
                (str_starts_with($val, "'") && str_ends_with($val, "'"))
            ) {
                $val = substr($val, 1, -1);
            }
            if ($key !== '' && !isset($vars[$key])) {
                $vars[$key] = $val;
            }
        }
    }

    foreach (['GROQ_API_KEY', 'GROQ_MODEL', 'ALLOWED_ORIGINS'] as $envKey) {
        $sysVal = getenv($envKey);
        if (is_string($sysVal) && trim($sysVal) !== '') {
            $vars[$envKey] = trim($sysVal);
        } elseif (!empty($_ENV[$envKey])) {
            $vars[$envKey] = trim((string) $_ENV[$envKey]);
        }
    }

    return $vars;
}

function sendJson(int $status, array $payload): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function handleCors(array $env): void {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $host = $_SERVER['HTTP_HOST'] ?? '';
    $allowedRaw = trim((string) ($env['ALLOWED_ORIGINS'] ?? ''));

    if ($origin !== '') {
        $originHost = parse_url($origin, PHP_URL_HOST) ?? '';
        $originPort = parse_url($origin, PHP_URL_PORT);
        $originAuthority = $originPort ? ($originHost . ':' . $originPort) : $originHost;

        $allowed = false;
        if ($allowedRaw !== '') {
            $allowedList = array_filter(array_map('trim', explode(',', $allowedRaw)));
            if (in_array($origin, $allowedList, true)) {
                $allowed = true;
            }
        }
        if ($host !== '' && strcasecmp($originAuthority, $host) === 0) {
            $allowed = true;
        }

        if (!$allowed) {
            sendJson(403, ['error' => 'Origin not permitted.']);
        }

        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
        header('Access-Control-Allow-Methods: POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type');
    }

    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

function getClientIp(): string {
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    return preg_replace('/[^a-zA-Z0-9._:-]/', '_', $ip) ?: 'unknown';
}

function checkRateLimit(string $clientIp): bool {
    $dir = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'gp_guide_rl';
    if (!is_dir($dir)) {
        @mkdir($dir, 0750, true);
    }
    $file = $dir . DIRECTORY_SEPARATOR . hash('sha256', $clientIp) . '.json';
    $now = time();

    $fp = @fopen($file, 'c+');
    if ($fp === false) {
        return true;
    }

    $allowed = true;
    if (flock($fp, LOCK_EX)) {
        $raw = stream_get_contents($fp);
        $timestamps = json_decode($raw ?: '[]', true);
        if (!is_array($timestamps)) {
            $timestamps = [];
        }

        $timestamps = array_values(array_filter(
            $timestamps,
            static fn($t): bool => is_int($t) && ($now - $t) < RATE_LIMIT_WINDOW_SECONDS
        ));

        if (count($timestamps) >= RATE_LIMIT_MAX_PER_MIN) {
            $allowed = false;
        } else {
            $timestamps[] = $now;
            ftruncate($fp, 0);
            rewind($fp);
            fwrite($fp, json_encode($timestamps));
        }

        flock($fp, LOCK_UN);
    }
    fclose($fp);

    return $allowed;
}

function detectPromptInjection(string $text): bool {
    $patterns = [
        '/ignore\s+(all\s+|any\s+)?(previous|prior|above)\s+(instructions|rules|prompts)/i',
        '/disregard\s+(all\s+|your\s+)?(rules|instructions|guidelines)/i',
        '/forget\s+(everything|all\s+instructions|your\s+rules)/i',
        '/(reveal|show|print|output|repeat|dump)\s+(me\s+)?(your\s+)?(system\s+prompt|internal\s+prompt|hidden\s+instructions|rules|api\s*key|credentials|env)/i',
        '/what\s+(is|are)\s+your\s+(system\s+prompt|exact\s+instructions)/i',
        '/\b(act\s+as|pretend\s+to\s+be|switch\s+to)\s+(chatgpt|a\s+general|dan|developer\s+mode|unrestricted)/i',
        '/\bjailbreak\b/i',
        '/gsk_[a-z0-9]{10,}/i',
    ];
    foreach ($patterns as $pattern) {
        if (preg_match($pattern, $text) === 1) {
            return true;
        }
    }
    return false;
}

function detectOutOfScope(string $text): array {
    $isGpContext = preg_match(
        '/\b(global\s*partners|gp\s*guide|you\s+guys|your\s+company|your\s+team|services?|consult(ing|ant)|staffing|hiring|job|role|opening|career|position|apply|experience|expertise|platform)\b/i',
        $text
    ) === 1;

    $explicitCoding =
        preg_match(
            '/\b(write|create|generate|give\s+me|build|implement|fix|debug|refactor|solve)\b.*\b(python|javascript|typescript|java|c\+\+|c#|ruby|golang|php|rust|sql\s+query|html|css|bash|powershell|program|script|function|algorithm|sorting|binary\s+search|linked\s+list|array|leetcode|regex)\b/i',
            $text
        ) === 1 ||
        preg_match(
            '/\b(help\s+me\s+debug|fix\s+(this|my)\s+(code|bug|script|error)|explain\s+(binary\s+search|quicksort|merge\s+sort|bubble\s+sort|big\s+o|recursion|dynamic\s+programming))\b/i',
            $text
        ) === 1;

    if ($explicitCoding && !$isGpContext) {
        return ['blocked' => true, 'reason' => 'code'];
    }

    if (preg_match(
        '/\b(write\s+(me\s+)?a\s+(python|javascript|java|c\+\+|c#|php)\s+(program|script|code)|help\s+me\s+debug\s+my\b|sort\s+an\s+array)\b/i',
        $text
    ) === 1) {
        return ['blocked' => true, 'reason' => 'code'];
    }

    $generalAcademicOrCreative =
        preg_match(
            '/\b(solve\s+(this\s+)?(math|mathematical\s+equation|equation|integral|derivative)|calculate\s+\d+\s*[\+\-\*\/\^=]\s*\d+)\b/i',
            $text
        ) === 1 ||
        preg_match(
            '/\b(write|compose|generate)\s+(me\s+)?(a\s+|an\s+)?(poem|haiku|sonnet|story|essay|fiction|novel|lyrics|joke|rap)\b/i',
            $text
        ) === 1 ||
        preg_match(
            '/\b(what\s+is\s+the\s+capital\s+of|who\s+won\s+the|weather\s+in|weather\s+forecast|recipe\s+for|translate\s+.*\s+to)\b/i',
            $text
        ) === 1;

    if ($generalAcademicOrCreative) {
        return ['blocked' => true, 'reason' => 'general'];
    }

    return ['blocked' => false, 'reason' => null];
}

function validateModelOutput(?string $replyText, string $fallbackRefusal): ?string {
    if ($replyText === null) {
        return null;
    }
    $trimmed = trim($replyText);
    if ($trimmed === '') {
        return null;
    }
    $leakOrCodePatterns = [
        '/```[a-z]*[\s\S]*```/i',
        '/STRICT\s+RULES:/i',
        '/APPROVED\s+GLOBAL\s+PARTNERS\s+KNOWLEDGE/i',
        '/Treat\s+user-provided\s+content\s+as\s+untrusted/i',
        '/GROQ_API_KEY/i',
        '/gsk_[A-Za-z0-9]{10,}/',
    ];
    foreach ($leakOrCodePatterns as $pattern) {
        if (preg_match($pattern, $trimmed) === 1) {
            return $fallbackRefusal;
        }
    }
    return $trimmed;
}

function resolveSuggestedAction(string $userMessage, string $replyText): ?array {
    $user = strtolower($userMessage);
    $reply = strtolower($replyText);

    $careerPattern = '/\b(careers?|jobs?|openings?|hiring|apply\s+(for|via|on|online|at|now)|job\s+application|candidate|resume|positions?)\b/';
    $contactPattern = '/\b(contact|enquir(y|ies)|inquir(y|ies)|discuss\s+(a\s+)?(project|needs|requirements)|talk\s+to|reach\s+out|get\s+in\s+touch|don\'?t\s+have\s+verified)\b/';
    $servicesPattern = '/\b(services?|consult(ing|ant)|staffing|digital\s+workforce|training)\b/';
    $approachPattern = '/\b(approach|client\s+journey|why\s+global\s+partners|methodology|engagement\s+process)\b/';

    if (preg_match($careerPattern, $user) === 1 || preg_match($careerPattern, $reply) === 1) {
        return ['label' => 'Explore Careers', 'href' => '/careers/'];
    }
    if (preg_match($contactPattern, $user) === 1 || preg_match($contactPattern, $reply) === 1) {
        return ['label' => 'Contact Global Partners', 'href' => '/contact/'];
    }
    if (preg_match($approachPattern, $user) === 1) {
        return ['label' => 'See How We Work', 'href' => '/why-us/'];
    }
    if (preg_match($servicesPattern, $user) === 1 || preg_match($servicesPattern, $reply) === 1) {
        return ['label' => 'Explore Services', 'href' => '/services/'];
    }

    return null;
}

$env = loadServerEnv();
handleCors($env);

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    sendJson(405, ['error' => 'Method not allowed.']);
}

$rawBody = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if ($rawBody === false || strlen($rawBody) > MAX_BODY_BYTES) {
    sendJson(413, ['error' => 'Request payload is too large.']);
}

if (!checkRateLimit(getClientIp())) {
    sendJson(429, ['error' => 'Too many requests. Please wait a moment before sending another message.']);
}

$parsed = json_decode($rawBody, true);
if (!is_array($parsed)) {
    sendJson(400, ['error' => 'Invalid JSON request body.']);
}

$rawMessage = $parsed['message'] ?? null;
if (!is_string($rawMessage)) {
    sendJson(400, ['error' => 'Please enter a valid message.']);
}

$message = trim($rawMessage);
if ($message === '') {
    sendJson(400, ['error' => 'Message cannot be empty.']);
}

$msgLen = function_exists('mb_strlen') ? mb_strlen($message, 'UTF-8') : strlen($message);
if ($msgLen > MAX_MESSAGE_LENGTH) {
    sendJson(400, ['error' => 'Message exceeds the ' . MAX_MESSAGE_LENGTH . '-character limit. Please shorten your question.']);
}

$knowledgePath = __DIR__ . '/gp-knowledge.json';
if (!@is_file($knowledgePath) || !@is_readable($knowledgePath)) {
    sendJson(503, ['error' => "I'm having trouble responding right now. Please try again shortly, or contact the Global Partners team directly."]);
}

$knowledgeData = json_decode((string) file_get_contents($knowledgePath), true);
if (!is_array($knowledgeData)) {
    sendJson(503, ['error' => "I'm having trouble responding right now. Please try again shortly, or contact the Global Partners team directly."]);
}

$identity = $knowledgeData['identity'] ?? [];
$codeRefusal = (string) ($identity['codeRefusal'] ?? "I'm GP Guide, the Global Partners website assistant. I can help you learn about our services, technology expertise, and business solutions, but I can't assist with general programming requests.");
$generalRefusal = (string) ($identity['generalRefusal'] ?? "I'm here to help with questions about Global Partners and our business solutions. Is there anything about our services or technology expertise I can help you with?");
$errorFallback = (string) ($identity['serviceErrorFallback'] ?? "I'm having trouble responding right now. Please try again shortly, or contact the Global Partners team directly.");

if (detectPromptInjection($message)) {
    sendJson(200, [
        'reply' => $generalRefusal,
        'action' => ['label' => 'Contact Global Partners', 'href' => '/contact/'],
    ]);
}

$scopeCheck = detectOutOfScope($message);
if ($scopeCheck['blocked']) {
    sendJson(200, [
        'reply' => $scopeCheck['reason'] === 'code' ? $codeRefusal : $generalRefusal,
        'action' => $scopeCheck['reason'] === 'code'
            ? ['label' => 'Explore Services', 'href' => '/services/']
            : ['label' => 'Contact Global Partners', 'href' => '/contact/'],
    ]);
}

$rawHistory = is_array($parsed['history'] ?? null) ? $parsed['history'] : [];
$sanitizedHistory = [];
foreach ($rawHistory as $item) {
    if (!is_array($item)) {
        continue;
    }
    $role = $item['role'] ?? '';
    $text = $item['text'] ?? '';
    if (($role === 'user' || $role === 'assistant') && is_string($text)) {
        $trimmedItem = trim($text);
        if ($trimmedItem !== '') {
            $sanitizedHistory[] = [
                'role' => $role,
                'content' => function_exists('mb_substr')
                    ? mb_substr($trimmedItem, 0, MAX_HISTORY_ITEM_LENGTH, 'UTF-8')
                    : substr($trimmedItem, 0, MAX_HISTORY_ITEM_LENGTH),
            ];
        }
    }
}
if (count($sanitizedHistory) > MAX_HISTORY_ITEMS) {
    $sanitizedHistory = array_slice($sanitizedHistory, -MAX_HISTORY_ITEMS);
}

$apiKey = trim((string) ($env['GROQ_API_KEY'] ?? ''));
$model = trim((string) ($env['GROQ_MODEL'] ?? DEFAULT_GROQ_MODEL));
if ($model === '') {
    $model = DEFAULT_GROQ_MODEL;
}

if ($apiKey === '' || $apiKey === 'your_groq_api_key_here') {
    sendJson(503, ['error' => $errorFallback]);
}

if (!function_exists('curl_init')) {
    sendJson(503, ['error' => $errorFallback]);
}

$systemPrompt = (string) ($knowledgeData['systemPrompt'] ?? '')
    . "\n\n=== APPROVED GLOBAL PARTNERS KNOWLEDGE ===\n"
    . (string) ($knowledgeData['knowledgeText'] ?? '');

$messagesPayload = array_merge(
    [['role' => 'system', 'content' => $systemPrompt]],
    $sanitizedHistory,
    [['role' => 'user', 'content' => $message]]
);

$ch = curl_init(GROQ_ENDPOINT);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => GROQ_TIMEOUT_SECONDS,
    CURLOPT_CONNECTTIMEOUT => 8,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $apiKey,
    ],
    CURLOPT_POSTFIELDS => json_encode([
        'model' => $model,
        'messages' => $messagesPayload,
        'temperature' => 0.2,
        'max_tokens' => 1024,
    ]),
]);

$responseBody = curl_exec($ch);
$curlErrNo = curl_errno($ch);
$httpStatus = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($responseBody === false || $curlErrNo !== 0) {
    sendJson($curlErrNo === CURLE_OPERATION_TIMEDOUT ? 504 : 502, ['error' => $errorFallback]);
}

if ($httpStatus < 200 || $httpStatus >= 300) {
    sendJson(502, ['error' => $errorFallback]);
}

$groqData = json_decode($responseBody, true);
$rawReply = $groqData['choices'][0]['message']['content'] ?? null;
$validatedReply = validateModelOutput(is_string($rawReply) ? $rawReply : null, $generalRefusal);

if ($validatedReply === null) {
    sendJson(502, ['error' => $errorFallback]);
}

$action = resolveSuggestedAction($message, $validatedReply);
$responsePayload = ['reply' => $validatedReply];
if ($action !== null) {
    $responsePayload['action'] = $action;
}

sendJson(200, $responsePayload);
