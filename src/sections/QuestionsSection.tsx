import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

const questions = [
  ['What can I discuss with your team?', 'Technology consulting, IT staffing, digital workforce solutions, corporate training, or a combination shaped around your needs.'],
  ['Are current roles listed on the site?', 'No current openings are listed here. Technology professionals can use the contact page to express interest.'],
  ['Do the technology names indicate formal partnerships?', 'No. The technology names describe areas of experience and do not imply vendor affiliation or endorsement.'],
]

export function QuestionsSection() {
  return <section className="section questions-section"><div className="wrap questions-layout">
    <div className="questions-intro"><SectionHeading eyebrow="A few useful details" title="Questions before we talk?" copy="Here are some quick answers about the services and information on this site."/><a className="text-link" href="/contact/">Ask us directly <ArrowUpRight size={16}/></a></div>
    <div className="questions-list">{questions.map(([question,answer],index)=><details className="question-item" key={question}><summary><span>0{index+1}</span>{question}<b aria-hidden="true">+</b></summary><p>{answer}</p></details>)}</div>
  </div></section>
}
