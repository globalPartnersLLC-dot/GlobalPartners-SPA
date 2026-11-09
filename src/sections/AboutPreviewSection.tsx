import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

export function AboutPreviewSection() {
  return <section className="section about-preview-section" id="about"><div className="wrap about-preview-layout">
    <div><SectionHeading eyebrow="About Global Partners" title="One partner across people and technology" copy="Business priorities rarely fit into a single lane. We bring technology and workforce needs into the same conversation so the next step starts with a fuller picture."/><a className="text-link" href="/about/">Meet Global Partners <ArrowUpRight size={16}/></a></div>
    <div className="about-preview-aside" aria-hidden="true"><span className="preview-orbit preview-orbit-one"/><span className="preview-orbit preview-orbit-two"/><span className="preview-node preview-node-one">People</span><span className="preview-node preview-node-two">Technology</span><span className="preview-node preview-node-three">Business goals</span><span className="preview-core">GP</span></div>
  </div></section>
}
