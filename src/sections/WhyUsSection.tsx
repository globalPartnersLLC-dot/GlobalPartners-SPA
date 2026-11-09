import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

const points = [
  ['01', 'Business-first thinking', 'Start with your requirements and priorities before exploring possible solutions.'],
  ['02', 'Flexible talent solutions', 'Shape staffing approaches around the people and delivery needs of each project.'],
  ['03', 'Technology and people', 'Bring systems, skills, and workforce needs into one practical conversation.'],
  ['04', 'Partnership mindset', 'Make room for clear communication, collaboration, and evolving requirements.'],
]

export function WhyUsSection() {
  return <section className="section why-section" id="why-us"><div className="wrap why-layout">
    <div className="why-intro"><SectionHeading eyebrow="Why Global Partners" title="A partner focused on practical outcomes" copy="Good work begins with listening. We bring a considered, collaborative approach to the people and technology decisions that move business forward."/><a className="text-link" href="#approach">How we work <ArrowUpRight size={16}/></a></div>
    <div className="why-list">{points.map(([number,title,body])=><article className="why-item" key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div><ArrowUpRight className="why-arrow" size={17}/></article>)}</div>
  </div></section>
}
