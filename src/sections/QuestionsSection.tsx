import { useState } from 'react'
import { ArrowUpRight, MessageSquare, Plus } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { useScrollReveal } from '../components/animations'

const faqItems = [
  {
    id: 'faq-1',
    number: '01',
    question: 'What can I discuss with your team?',
    answer:
      'Technology consulting, IT staffing, digital workforce solutions, corporate training, or a combination shaped around your needs. Whether you need specialized engineering talent, cloud architecture guidance, or enterprise platform expertise, we can discuss scope, timelines, and resourcing models.',
  },
  {
    id: 'faq-2',
    number: '02',
    question: 'Are current roles listed on the site?',
    answer:
      'No current openings are listed here on the homepage. Technology professionals and consultants can visit our Careers page or use the contact form to express interest, share their resume, and discuss upcoming client project engagements.',
  },
  {
    id: 'faq-3',
    number: '03',
    question: 'Do the technology names indicate formal partnerships?',
    answer:
      'No. The technology and platform names referenced describe our team’s hands-on engineering experience and capabilities, and do not imply formal vendor affiliation or official corporate endorsement.',
  },
  {
    id: 'faq-4',
    number: '04',
    question: 'What engagement and delivery models do you offer?',
    answer:
      'We offer adaptable engagement models tailored to client needs—including dedicated managed project squads, contract and contract-to-hire staffing, and targeted technical consulting across critical milestones.',
  },
  {
    id: 'faq-5',
    number: '05',
    question: 'Where is Global Partners based and what areas do you serve?',
    answer:
      'Global Partners LLC is headquartered in Delaware, USA, serving enterprise clients and distributed project teams across North America and select international markets.',
  },
]

export function QuestionsSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>()
  const [openIds, setOpenIds] = useState<string[]>(['faq-1'])

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section className="section questions-section" id="faq" ref={ref}>
      <div className="wrap questions-layout">
        <div className={`questions-intro reveal-on-scroll ${isVisible ? 'in-view' : ''}`}>
          <SectionHeading
            eyebrow="A few useful details"
            title="Questions before we talk?"
            copy="Here are quick answers about the services, technology platforms, talent engagements, and information on this site."
          />

          <div className="questions-cta-box">
            <div className="questions-cta-icon">
              <MessageSquare size={22} />
            </div>
            <h4>Still have questions? Let’s talk.</h4>
            <p>
              Our team is ready to discuss your specific technical initiatives, workforce requirements,
              or upcoming project milestones.
            </p>
            <a className="questions-direct-cta" href="/contact/">
              <span>Ask us directly</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className={`questions-accordion-wrap reveal-on-scroll ${isVisible ? 'in-view' : ''}`}>
          <div className="questions-list" role="region" aria-label="Frequently Asked Questions">
            {faqItems.map(({ id, number, question, answer }) => {
              const isOpen = openIds.includes(id)

              return (
                <div
                  key={id}
                  className={`faq-accordion-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-accordion-trigger"
                    onClick={() => toggleItem(id)}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-content`}
                    id={`${id}-trigger`}
                  >
                    <div className="faq-trigger-left">
                      <span className="faq-index">{number}</span>
                      <span className="faq-question-text">{question}</span>
                    </div>
                    <span className="faq-icon-pill" aria-hidden="true">
                      <Plus size={16} className={`faq-plus-icon ${isOpen ? 'is-rotated' : ''}`} />
                    </span>
                  </button>

                  <div
                    id={`${id}-content`}
                    role="region"
                    aria-labelledby={`${id}-trigger`}
                    className={`faq-accordion-content ${isOpen ? 'is-expanded' : ''}`}
                  >
                    <div className="faq-answer-inner">
                      <p>{answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
