import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Bot, MessageCircle, X } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'

type ChatMessage = { role: 'assistant' | 'visitor'; text: string; action?: { label: string; href: string } }

const answers: Record<string, Omit<ChatMessage, 'role'>> = {
  services: {
    text: 'Global Partners supports technology consulting, IT staffing, digital workforce solutions, and corporate training.',
    action: { label: 'Explore services', href: '/services/' },
  },
  contact: {
    text: 'Use the contact page to share what you are working toward. The form is a front-end demo until a verified delivery destination is configured.',
    action: { label: 'Go to contact page', href: '/contact/' },
  },
  location: {
    text: `${siteConfig.legalName} is located at ${siteConfig.address[0]}, ${siteConfig.address[1]}.`,
    action: { label: 'Get directions', href: siteConfig.mapUrl },
  },
  careers: {
    text: 'There are no current openings listed on this site. Technology professionals can use the contact page to express interest.',
    action: { label: 'Ask about opportunities', href: '/contact/' },
  },
  technology: {
    text: 'The site highlights AWS, Workday, SAP, Oracle, DevOps, ADP, Kronos / UKG, Boomi, and Salesforce as areas of experience. These names do not imply vendor affiliation.',
    action: { label: 'See technology areas', href: '/#technology' },
  },
}

const prompts = [
  { id: 'services', label: 'What services do you offer?' },
  { id: 'technology', label: 'Which technologies?' },
  { id: 'careers', label: 'Are you hiring?' },
  { id: 'location', label: 'Where are you based?' },
  { id: 'contact', label: 'How can I reach you?' },  
]

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const logRef = useRef<HTMLDivElement>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', text: 'Hi, I’m GP Guide. Pick a question and I’ll point you to the right information.' },
  ])

  const answer = (id: string, label: string) => {
    const response = answers[id]
    setMessages(current => [...current, { role: 'visitor', text: label }, { role: 'assistant', ...response }])
  }

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [messages, open])

  return <div className="chat-widget">
    {open && <section className="chat-panel" role="dialog" aria-modal="false" aria-labelledby="chat-title">
      <header className="chat-header"><span className="chat-bot-icon"><Bot size={19}/></span><div><strong id="chat-title">GP Guide</strong><small>Quick answers · automated</small></div><button className="chat-close" type="button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={19}/></button></header>
      <div className="chat-log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions">
        {messages.map((message, index) => <div className={`chat-message chat-${message.role}`} key={`${message.role}-${index}`}>
          <p>{message.text}</p>
          {message.action && <a href={message.action.href} target={message.action.href.startsWith('http') ? '_blank' : undefined} rel={message.action.href.startsWith('http') ? 'noreferrer' : undefined}>{message.action.label}<ArrowUpRight size={14}/></a>}
        </div>)}
      </div>
      <div className="chat-prompts" aria-label="Suggested questions">
        {prompts.map(prompt => <button type="button" key={prompt.id} onClick={() => answer(prompt.id, prompt.label)}>{prompt.label}</button>)}
      </div>
      <p className="chat-disclaimer">Preset answers only. For anything else, <a href="/contact/">contact us</a>.</p>
    </section>}
    <button className="chat-launcher" type="button" aria-label={open ? 'Close GP Guide chat' : 'Open GP Guide chat'} aria-expanded={open} onClick={() => setOpen(value => !value)}>
      {open ? <X size={22}/> : <><MessageCircle size={20}/><span>Ask GP Guide</span></>}
    </button>
  </div>
}
