import { services } from '../data/services'
import { SectionHeading } from '../components/SectionHeading'
import { ServiceCard } from '../components/ServiceCard'

export function ServicesSection() {
  return <section className="section services-section" id="services"><div className="wrap">
    <div className="services-intro"><SectionHeading eyebrow="What we do" title="Solutions that move business forward" copy="A flexible mix of technology expertise and workforce support, shaped around the challenge in front of you."/><span className="side-note">01 — 04<br/>Capabilities</span></div>
    <div className="services-grid">{services.map(service => <ServiceCard key={service.number} service={service}/>)}</div>
    <div className="services-footnote"><span>Need a different combination?</span><a href="/contact/">Let’s find the right fit <span>↗</span></a></div>
  </div></section>
}
