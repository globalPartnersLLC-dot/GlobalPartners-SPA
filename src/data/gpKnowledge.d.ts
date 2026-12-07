export declare const GP_IDENTITY: {
  name: string
  organization: string
  legalName: string
  role: string
  initialGreeting: string
  inputPlaceholder: string
  unverifiedFallback: string
  serviceErrorFallback: string
  codeRefusal: string
  generalRefusal: string
}

export declare const GP_KNOWLEDGE: Record<string, unknown>
export declare const GP_SYSTEM_PROMPT: string
export declare function formatKnowledgeForPrompt(): string
