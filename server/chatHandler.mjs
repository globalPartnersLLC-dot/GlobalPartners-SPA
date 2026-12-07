import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  GP_IDENTITY,
  GP_SYSTEM_PROMPT,
  formatKnowledgeForPrompt,
} from '../src/data/gpKnowledge.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const PROJECT_ROOT = path.resolve(__dirname, '..')

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions'
const DEFAULT_GROQ_MODEL = 'openai/gpt-oss-20b'
const MAX_BODY_BYTES = 16 * 1024
const MAX_MESSAGE_LENGTH = 1000
const MAX_HISTORY_ITEMS = 6
const MAX_HISTORY_ITEM_LENGTH = 1200
const GROQ_TIMEOUT_MS = 18000

const RATE_LIMIT_WINDOW_MS = 60 * 1000
const RATE_LIMIT_MAX_PER_MIN = 15

// In-memory sliding window rate limit store (per IP)
const rateLimitStore = new Map()

/**
 * Parse .env.local or .env on the server side without exposing secrets to Vite client bundles.
 */
function readServerEnv() {
  const envVars = { ...process.env }
  for (const filename of ['.env', '.env.local']) {
    const filePath = path.join(PROJECT_ROOT, filename)
    if (!fs.existsSync(filePath)) continue
    try {
      const content = fs.readFileSync(filePath, 'utf8')
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim()
        if (!line || line.startsWith('#')) continue
        const eqIdx = line.indexOf('=')
        if (eqIdx <= 0) continue
        const key = line.slice(0, eqIdx).trim()
        let val = line.slice(eqIdx + 1).trim()
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1)
        }
        if (key && !(key in envVars && envVars[key])) {
          envVars[key] = val
        }
      }
    } catch {
      // Ignore unreadable env files
    }
  }
  return envVars
}

function checkRateLimit(clientIp) {
  const now = Date.now()
  const key = clientIp || 'unknown'
  const timestamps = (rateLimitStore.get(key) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  )

  if (timestamps.length >= RATE_LIMIT_MAX_PER_MIN) {
    rateLimitStore.set(key, timestamps)
    return false
  }

  timestamps.push(now)
  rateLimitStore.set(key, timestamps)

  if (rateLimitStore.size > 500) {
    for (const [ip, list] of rateLimitStore.entries()) {
      const active = list.filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
      if (active.length === 0) rateLimitStore.delete(ip)
      else rateLimitStore.set(ip, active)
    }
  }

  return true
}

function detectPromptInjection(text) {
  const normalized = text.toLowerCase()
  const injectionPatterns = [
    /ignore\s+(all\s+|any\s+)?(previous|prior|above)\s+(instructions|rules|prompts)/i,
    /disregard\s+(all\s+|your\s+)?(rules|instructions|guidelines)/i,
    /forget\s+(everything|all\s+instructions|your\s+rules)/i,
    /(reveal|show|print|output|repeat|dump)\s+(me\s+)?(your\s+)?(system\s+prompt|internal\s+prompt|hidden\s+instructions|rules|api\s*key|credentials|env)/i,
    /what\s+(is|are)\s+your\s+(system\s+prompt|exact\s+instructions)/i,
    /\b(act\s+as|pretend\s+to\s+be|switch\s+to)\s+(chatgpt|a\s+general|dan|developer\s+mode|unrestricted)/i,
    /\bjailbreak\b/i,
    /gsk_[a-z0-9]{10,}/i,
  ]
  return injectionPatterns.some((re) => re.test(normalized))
}

function detectOutOfScope(text) {
  const normalized = text.toLowerCase()

  const isGlobalPartnersContext =
    /\b(global\s*partners|gp\s*guide|you\s+guys|your\s+company|your\s+team|services?|consult(ing|ant)|staffing|hiring|job|role|opening|career|position|apply|experience|expertise|platform)\b/i.test(
      normalized
    )

  const explicitCodingRequest =
    /\b(write|create|generate|give\s+me|build|implement|fix|debug|refactor|solve)\b.*\b(python|javascript|typescript|java|c\+\+|c#|ruby|golang|php|rust|sql\s+query|html|css|bash|powershell|program|script|function|algorithm|sorting|binary\s+search|linked\s+list|array|leetcode|regex)\b/i.test(
      normalized
    ) ||
    /\b(help\s+me\s+debug|fix\s+(this|my)\s+(code|bug|script|error)|explain\s+(binary\s+search|quicksort|merge\s+sort|bubble\s+sort|big\s+o|recursion|dynamic\s+programming))\b/i.test(
      normalized
    )

  if (explicitCodingRequest && !isGlobalPartnersContext) {
    return { blocked: true, reason: 'code' }
  }

  if (
    /\b(write\s+(me\s+)?a\s+(python|javascript|java|c\+\+|c#|php)\s+(program|script|code)|help\s+me\s+debug\s+my\b|sort\s+an\s+array)\b/i.test(
      normalized
    )
  ) {
    return { blocked: true, reason: 'code' }
  }

  const generalAcademicOrCreative =
    /\b(solve\s+(this\s+)?(math|mathematical\s+equation|equation|integral|derivative)|calculate\s+\d+\s*[\+\-\*\/\^=]\s*\d+)\b/i.test(
      normalized
    ) ||
    /\b(write|compose|generate)\s+(me\s+)?(a\s+|an\s+)?(poem|haiku|sonnet|story|essay|fiction|novel|lyrics|joke|rap)\b/i.test(
      normalized
    ) ||
    /\b(what\s+is\s+the\s+capital\s+of|who\s+won\s+the|weather\s+in|weather\s+forecast|recipe\s+for|translate\s+.*\s+to)\b/i.test(
      normalized
    )

  if (generalAcademicOrCreative) {
    return { blocked: true, reason: 'general' }
  }

  return { blocked: false, reason: null }
}

function validateModelOutput(replyText) {
  if (!replyText || typeof replyText !== 'string') return null
  const trimmed = replyText.trim()
  if (!trimmed) return null

  const leakOrCodePatterns = [
    /```[a-z]*[\s\S]*```/i,
    /STRICT\s+RULES:/i,
    /APPROVED\s+GLOBAL\s+PARTNERS\s+KNOWLEDGE/i,
    /Treat\s+user-provided\s+content\s+as\s+untrusted/i,
    /GROQ_API_KEY/i,
    /gsk_[A-Za-z0-9]{10,}/,
  ]

  if (leakOrCodePatterns.some((re) => re.test(trimmed))) {
    return GP_IDENTITY.generalRefusal
  }

  return trimmed
}

function resolveSuggestedAction(userMessage, replyText) {
  const user = userMessage.toLowerCase()
  const reply = replyText.toLowerCase()

  const careerPattern =
    /\b(careers?|jobs?|openings?|hiring|apply\s+(for|via|on|online|at|now)|job\s+application|candidate|resume|positions?)\b/
  const contactPattern =
    /\b(contact|enquir(y|ies)|inquir(y|ies)|discuss\s+(a\s+)?(project|needs|requirements)|talk\s+to|reach\s+out|get\s+in\s+touch|don'?t\s+have\s+verified)\b/
  const servicesPattern =
    /\b(services?|consult(ing|ant)|staffing|digital\s+workforce|training)\b/
  const approachPattern =
    /\b(approach|client\s+journey|why\s+global\s+partners|methodology|engagement\s+process)\b/

  if (careerPattern.test(user) || careerPattern.test(reply)) {
    return { label: 'Explore Careers', href: '/careers/' }
  }

  if (contactPattern.test(user) || contactPattern.test(reply)) {
    return { label: 'Contact Global Partners', href: '/contact/' }
  }

  if (approachPattern.test(user)) {
    return { label: 'See How We Work', href: '/why-us/' }
  }

  if (servicesPattern.test(user) || servicesPattern.test(reply)) {
    return { label: 'Explore Services', href: '/services/' }
  }

  return undefined
}

export async function processChatRequest({ method, bodyText, clientIp }) {
  if (method !== 'POST') {
    return {
      status: 405,
      body: { error: 'Method not allowed.' },
    }
  }

  if (typeof bodyText !== 'string' || Buffer.byteLength(bodyText, 'utf8') > MAX_BODY_BYTES) {
    return {
      status: 413,
      body: { error: 'Request payload is too large.' },
    }
  }

  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        error: 'Too many requests. Please wait a moment before sending another message.',
      },
    }
  }

  let parsed
  try {
    parsed = JSON.parse(bodyText)
  } catch {
    return {
      status: 400,
      body: { error: 'Invalid JSON request body.' },
    }
  }

  const rawMessage = parsed?.message
  if (typeof rawMessage !== 'string') {
    return {
      status: 400,
      body: { error: 'Please enter a valid message.' },
    }
  }

  const message = rawMessage.trim()
  if (!message) {
    return {
      status: 400,
      body: { error: 'Message cannot be empty.' },
    }
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return {
      status: 400,
      body: {
        error: `Message exceeds the ${MAX_MESSAGE_LENGTH}-character limit. Please shorten your question.`,
      },
    }
  }

  if (detectPromptInjection(message)) {
    return {
      status: 200,
      body: {
        reply: GP_IDENTITY.generalRefusal,
        action: { label: 'Contact Global Partners', href: '/contact/' },
      },
    }
  }

  const scopeCheck = detectOutOfScope(message)
  if (scopeCheck.blocked) {
    return {
      status: 200,
      body: {
        reply:
          scopeCheck.reason === 'code'
            ? GP_IDENTITY.codeRefusal
            : GP_IDENTITY.generalRefusal,
        action:
          scopeCheck.reason === 'code'
            ? { label: 'Explore Services', href: '/services/' }
            : { label: 'Contact Global Partners', href: '/contact/' },
      },
    }
  }

  const rawHistory = Array.isArray(parsed?.history) ? parsed.history : []
  const sanitizedHistory = rawHistory
    .filter(
      (item) =>
        item &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0
    )
    .slice(-MAX_HISTORY_ITEMS)
    .map((item) => ({
      role: item.role,
      content: item.text.trim().slice(0, MAX_HISTORY_ITEM_LENGTH),
    }))

  const env = readServerEnv()
  const apiKey = (env.GROQ_API_KEY || '').trim()
  const model = (env.GROQ_MODEL || DEFAULT_GROQ_MODEL).trim()

  if (!apiKey) {
    return {
      status: 503,
      body: {
        error: GP_IDENTITY.serviceErrorFallback,
      },
    }
  }

  const systemPrompt = `${GP_SYSTEM_PROMPT}\n\n=== APPROVED GLOBAL PARTNERS KNOWLEDGE ===\n${formatKnowledgeForPrompt()}`

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), GROQ_TIMEOUT_MS)

  try {
    const groqResponse = await fetch(GROQ_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          ...sanitizedHistory,
          { role: 'user', content: message },
        ],
        temperature: 0.2,
        max_tokens: 1024,
      }),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!groqResponse.ok) {
      return {
        status: 502,
        body: { error: GP_IDENTITY.serviceErrorFallback },
      }
    }

    const data = await groqResponse.json()
    const rawReply = data?.choices?.[0]?.message?.content
    const validatedReply = validateModelOutput(rawReply)

    if (!validatedReply) {
      return {
        status: 502,
        body: { error: GP_IDENTITY.serviceErrorFallback },
      }
    }

    const action = resolveSuggestedAction(message, validatedReply)

    return {
      status: 200,
      body: {
        reply: validatedReply,
        ...(action ? { action } : {}),
      },
    }
  } catch (err) {
    clearTimeout(timeoutId)
    const isTimeout = err && typeof err === 'object' && err.name === 'AbortError'
    return {
      status: isTimeout ? 504 : 502,
      body: { error: GP_IDENTITY.serviceErrorFallback },
    }
  }
}
