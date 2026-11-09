import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

const values = ['Start with business context', 'Connect people and technology', 'Keep the conversation collaborative']

export function WhyUsPreviewSection() {
  return <section className="section why-preview-section"><div className="wrap why-preview-layout">
    <SectionHeading eyebrow="Why Global Partners" title="A thoughtful partner for what comes next" copy="Our approach starts with listening, clear priorities, and a practical view of the people and systems involved."/>
    <div className="why-preview-points">{values.map((value, index) => <div key={value}><span>0{index + 1}</span><p>{value}</p></div>)}<a className="text-link" href="/why-us/">Get to know our approach <ArrowUpRight size={16}/></a></div>
  </div></section>
}
