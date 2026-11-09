import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

export function AboutSection() {
  return <section className="section about-section" id="about"><div className="wrap about-layout">
    <div className="about-visual" aria-hidden="true"><div className="about-stamp">GP<span>·</span>PARTNERS</div><div className="about-orbit orbit-a"/><div className="about-orbit orbit-b"/><div className="about-orbit orbit-c"/><div className="about-center"><span>People</span><b>+</b><span>Technology</span></div><div className="about-coordinate">A connected perspective<br/>for complex work.</div></div>
    <div className="about-content"><SectionHeading eyebrow="A partner for progress" title="Built around your business goals" copy="Global Partners LLC brings technology and workforce capabilities into the same conversation. We work to understand what matters to your business, then help turn priorities into practical next steps."/>
      <div className="principles"><div><span>01</span><h3>Partnership</h3><p>Clear communication and shared context from the start.</p></div><div><span>02</span><h3>Practical expertise</h3><p>Grounded thinking that connects plans with real work.</p></div><div><span>03</span><h3>Long-term value</h3><p>Solutions designed to support what comes after launch.</p></div></div>
      <a className="text-link" href="/why-us/">What guides our work <ArrowUpRight size={16}/></a>
    </div>
  </div></section>
}
