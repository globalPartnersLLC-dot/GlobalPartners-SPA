import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { services } from '../data/services'

export function ServicesPreviewSection() {
  return <section className="section services-preview-section"><div className="wrap">
    <div className="services-preview-heading"><SectionHeading eyebrow="How we can help" title="Support for the work ahead" copy="Explore services across technology, talent, workforce systems, and learning."/><a className="text-link" href="/services/">View all services <ArrowUpRight size={16}/></a></div>
    <div className="services-preview-grid">{services.map(({ number, title, description, icon: Icon }) => <a className="services-preview-card" href="/services/" key={number}><span className="service-icon"><Icon size={19}/></span><span className="services-preview-number">{number}</span><h3>{title}</h3><p>{description}</p><span className="services-preview-link">Explore service <ArrowUpRight size={14}/></span></a>)}</div>
  </div></section>
}
