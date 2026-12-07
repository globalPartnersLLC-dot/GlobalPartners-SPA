import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent } from 'react'
import {
  ArrowUpRight,
  Bot,
  RotateCcw,
  SendHorizontal,
  X,
} from 'lucide-react'
import { GP_IDENTITY } from '../data/gpKnowledge'

type ChatRole = 'assistant' | 'visitor'

type ChatAction = {
  label: string
  href: string
}

type ChatMessage = {
  id: string
  role: ChatRole
  text: string
  action?: ChatAction
  isError?: boolean
  retryPrompt?: string
}

type ChatWidgetProps = {
  onNavigate?: (href: string) => void
}

const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL || '/api/chat.php'
const MAX_INPUT_LENGTH = 1000

const SUGGESTED_PROMPTS = [
  'What does Global Partners do?',
  'What services do you offer?',
  'Which technologies do you work with?',
  'Are there open roles on Careers?',
  'How can I discuss a project?',
]

function createInitialMessages(): ChatMessage[] {
  return [
    {
      id: 'greeting',
      role: 'assistant',
      text: GP_IDENTITY.initialGreeting,
    },
  ]
}

export function ChatWidget({ onNavigate }: ChatWidgetProps) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(createInitialMessages)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight
    }
  }, [messages, isLoading, open])

  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
    }
  }, [open])

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  const clearChat = () => {
    if (isLoading) return
    setMessages(createInitialMessages())
    setInput('')
    inputRef.current?.focus()
  }

  const sendMessage = async (rawText: string, options?: { isRetry?: boolean }) => {
    const trimmed = rawText.trim()
    if (!trimmed || isLoading) return

    const historySnapshot = messages
      .filter((m) => !m.isError && m.id !== 'greeting')
      .slice(-6)
      .map((m) => ({
        role: m.role === 'visitor' ? 'user' : 'assistant',
        text: m.text,
      }))

    if (options?.isRetry) {
      setMessages((current) => current.filter((m) => !m.isError))
    } else {
      const visitorMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'visitor',
        text: trimmed,
      }
      setMessages((current) => [...current.filter((m) => !m.isError), visitorMsg])
      setInput('')
    }

    setIsLoading(true)

    try {
      const response = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          history: historySnapshot,
        }),
      })

      let data: { reply?: string; error?: string; action?: ChatAction } | null = null
      try {
        data = await response.json()
      } catch {
        data = null
      }

      if (response.ok && data?.reply) {
        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
          action: data.action,
        }
        setMessages((current) => [...current, assistantMsg])
      } else {
        const errorText =
          response.status === 429 && data?.error
            ? data.error
            : GP_IDENTITY.serviceErrorFallback
        setMessages((current) => [
          ...current,
          {
            id: `error-${Date.now()}`,
            role: 'assistant',
            text: errorText,
            action: { label: 'Contact our team', href: '/contact/' },
            isError: true,
            retryPrompt: trimmed,
          },
        ])
      }
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          text: GP_IDENTITY.serviceErrorFallback,
          action: { label: 'Contact our team', href: '/contact/' },
          isError: true,
          retryPrompt: trimmed,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      void sendMessage(input)
    }
  }

  const showStarterPrompts = messages.length === 1 && !isLoading

  return (
    <div className="chat-widget">
      {open && (
        <section
          className="chat-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="chat-title"
        >
          <header className="chat-header">
            <span className="chat-bot-icon" aria-hidden="true">
              <Bot size={19} />
            </span>
            <div className="chat-header-meta">
              <strong id="chat-title">GP Guide</strong>
              <small className="chat-status-row">
                <span className="chat-online-dot" aria-hidden="true" />
                <span>Global Partners Assistant · Online</span>
              </small>
            </div>
            <div className="chat-header-actions">
              <button
                className="chat-header-btn"
                type="button"
                onClick={clearChat}
                disabled={isLoading || messages.length <= 1}
                aria-label="Clear conversation"
                title="Clear conversation"
              >
                <RotateCcw size={16} />
              </button>
              <button
                className="chat-close"
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                title="Close"
              >
                <X size={19} />
              </button>
            </div>
          </header>

          <div
            className="chat-log"
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message) => (
              <div
                className={`chat-message chat-${message.role} ${
                  message.isError ? 'chat-error-bubble' : ''
                }`}
                key={message.id}
              >
                <p>{message.text}</p>
                {(message.action || message.retryPrompt) && (
                  <div className="chat-bubble-actions">
                    {message.action && (
                      <a
                        className="chat-action-link"
                        href={message.action.href}
                        onClick={(e) => handleLinkClick(e, message.action!.href)}
                        target={message.action.href.startsWith('http') ? '_blank' : undefined}
                        rel={message.action.href.startsWith('http') ? 'noreferrer' : undefined}
                      >
                        <span>{message.action.label}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                    {message.retryPrompt && (
                      <button
                        type="button"
                        className="chat-retry-btn"
                        onClick={() => void sendMessage(message.retryPrompt!, { isRetry: true })}
                        disabled={isLoading}
                      >
                        <RotateCcw size={12} />
                        <span>Retry</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div
                className="chat-message chat-assistant chat-typing"
                aria-label="GP Guide is typing"
              >
                <span className="typing-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            )}
          </div>

          {showStarterPrompts && (
            <div className="chat-prompts" aria-label="Suggested questions">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  type="button"
                  key={prompt}
                  onClick={() => void sendMessage(prompt)}
                  disabled={isLoading}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form
            className="chat-composer"
            onSubmit={(e) => {
              e.preventDefault()
              void sendMessage(input)
            }}
          >
            <textarea
              ref={inputRef}
              className="chat-input"
              rows={1}
              maxLength={MAX_INPUT_LENGTH}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={GP_IDENTITY.inputPlaceholder}
              aria-label="Message GP Guide"
              disabled={isLoading}
            />
            <button
              type="submit"
              className="chat-send-btn"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
            >
              <SendHorizontal size={17} />
            </button>
          </form>

          <p className="chat-disclaimer">
            AI assistant for Global Partners enquiries ·{' '}
            <a href="/contact/" onClick={(e) => handleLinkClick(e, '/contact/')}>
              Contact our team
            </a>
          </p>
        </section>
      )}

      <button
        className="chat-launcher"
        type="button"
        aria-label={open ? 'Close GP Guide chat' : 'Open GP Guide chat'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <X size={22} />
        ) : (
          <>
            <Bot size={22} strokeWidth={2} aria-hidden="true" />
            <span>Ask GP Guide</span>
          </>
        )}
      </button>
    </div>
  )
}
