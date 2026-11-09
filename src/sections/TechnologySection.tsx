import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

const expertise = [
  ['Cloud & infrastructure', 'Cloud platforms', 'IT operations', 'Infrastructure'],
  ['Enterprise applications', 'Business systems', 'Application ecosystems', 'Implementation support'],
  ['People & workforce', 'HR systems', 'Workforce management', 'Platform support'],
  ['Integration & operations', 'Integration', 'Automation', 'DevOps practices'],
]

export function TechnologySection() {
  return <section className="section technology-section" id="technology"><div className="wrap technology-layout"><div className="technology-copy"><SectionHeading eyebrow="Technology expertise" title="The right expertise for connected work" copy="Our focus spans the platforms and operating environments that help teams run, adapt, and grow."/><a href="/contact/" className="text-link">Talk through your needs <ArrowUpRight size={16}/></a></div><div className="expertise-grid">{expertise.map(([title,...tags], index)=><article className="expertise-card" key={title}><span className="expertise-index">0{index+1}</span><h3>{title}</h3><div className="expertise-tags">{tags.map(tag=><span key={tag}>{tag}</span>)}</div></article>)}</div></div></section>
}
