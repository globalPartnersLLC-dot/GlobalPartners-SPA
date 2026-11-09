import { ArrowRight } from 'lucide-react'
import { PageIntro } from '../components/PageIntro'
import { ServicesSection } from '../sections/ServicesSection'
import { ApproachSection } from '../sections/ApproachSection'

export function ServicesPage() {
  return <><PageIntro eyebrow="Services" title="The right support for your next step" copy="Explore technology consulting, IT staffing, digital workforce support, and corporate training. Each service starts with understanding the needs behind the work."/><ServicesSection/><section className="service-guidance-section"><div className="wrap service-guidance-layout"><div><p className="eyebrow"><span/>Choosing a starting point</p><h2>Begin with the challenge you need to solve.</h2></div><div className="service-guidance-copy"><p>Some initiatives call for focused technology guidance. Others need people with specific skills, help with workforce systems, or learning that supports a team. We can discuss these needs together and identify a sensible next step.</p><p>A first conversation can cover your objectives, existing environment, timing, and the capabilities you are looking for.</p><a className="button button-primary" href="/contact/">Discuss your needs <ArrowRight size={17}/></a></div></div></section><ApproachSection/></>
}
