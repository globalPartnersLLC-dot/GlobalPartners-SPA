import { SectionHeading } from '../components/SectionHeading'

const principles = [
  ['01', 'Start with context', 'Understand the business goal, constraints, and people involved before shaping a path forward.'],
  ['02', 'Bring the right mix', 'Consider technology expertise and workforce capabilities together around the work.'],
  ['03', 'Keep aligned', 'Communicate clearly as priorities shift and the engagement takes shape.'],
]

export function PartnershipSection() {
  return <section className="section partnership-section"><div className="wrap">
    <SectionHeading eyebrow="A considered approach" title="Good work starts with good alignment" copy="Every organization is working through its own mix of priorities. A useful partnership makes space for the context behind them."/>
    <div className="partnership-grid">{principles.map(([number,title,copy])=><article className="partnership-card" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p><i aria-hidden="true">↗</i></article>)}</div>
  </div></section>
}
