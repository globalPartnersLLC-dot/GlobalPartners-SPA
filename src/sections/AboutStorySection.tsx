import { ArrowUpRight, BookOpenCheck, Network, UsersRound, Workflow } from 'lucide-react'

const focusAreas = [
  { Icon: Network, title: 'Technology that serves the work', copy: 'Plan and support business systems with attention to the teams, processes, and goals around them.' },
  { Icon: UsersRound, title: 'Talent connected to priorities', copy: 'Bring the right skills into view by starting with the work to be done and the capabilities it calls for.' },
  { Icon: Workflow, title: 'Workforce systems that fit people', copy: 'Consider the tools and workflows that shape how employees get work done and how organizations support them.' },
  { Icon: BookOpenCheck, title: 'Learning for practical growth', copy: 'Build technology knowledge and confidence with training shaped around real roles and business needs.' },
]

export function AboutStorySection() {
  return <section className="section about-story-section"><div className="wrap">
    <div className="about-story-intro"><div><p className="eyebrow"><span/>Our story</p><h2>Connecting talent and technology around meaningful work.</h2></div><div className="about-story-copy"><p>Global Partners is built around a simple idea: business priorities are easier to move forward when the people, systems, and skills involved are considered together.</p><p>That perspective guides how we approach technology consulting, staffing, digital workforce support, and training. We begin by understanding the context, then shape a practical conversation around what could help.</p><a className="text-link" href="/services/">Explore our services <ArrowUpRight size={16}/></a></div></div>
    <div className="about-focus-grid" aria-label="Our areas of focus">{focusAreas.map(({ Icon, title, copy }, index) => <article className="about-focus-card" key={title}><span className="about-focus-icon"><Icon size={20} strokeWidth={1.7}/></span><span className="about-focus-number">0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    <div className="about-culture-note"><span className="about-culture-mark" aria-hidden="true">GP</span><div><p className="eyebrow">People make the difference</p><p>Every system and service ultimately affects people. We value clear communication, respect for the experience people bring, and thoughtful collaboration across teams.</p></div><a className="text-link" href="/why-us/">How we work <ArrowUpRight size={16}/></a></div>
  </div></section>
}
