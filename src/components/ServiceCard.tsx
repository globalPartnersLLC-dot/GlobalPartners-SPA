import { ArrowUpRight } from 'lucide-react'
import type { Service } from '../data/services'

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon
  return <article className="service-card">
    <div className="service-card-top"><span className="service-icon"><Icon size={21} strokeWidth={1.7} /></span><span className="service-number">{service.number}</span></div>
    <h3>{service.title}</h3><p>{service.description}</p>
    <ul>{service.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
    <a href="/contact/" className="text-link">Discuss your needs <ArrowUpRight size={16} /></a>
  </article>
}
