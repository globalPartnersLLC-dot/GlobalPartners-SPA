import { ArrowRight, MoveUpRight } from 'lucide-react'

export function CareersSection() {
  return <section className="careers-section" id="careers"><div className="wrap careers-layout"><div><p className="eyebrow"><span/>For technology professionals</p><h2>Build what’s <em>next</em> with us.</h2></div><div className="careers-copy"><p>We value curious minds, practical skills, and people who want to contribute to meaningful technology and business outcomes.</p><a className="button button-light" href="/careers/#open-positions">Open positions <ArrowRight size={17}/></a></div><MoveUpRight className="careers-mark" size={130} strokeWidth={0.8} aria-hidden="true"/></div></section>
}
