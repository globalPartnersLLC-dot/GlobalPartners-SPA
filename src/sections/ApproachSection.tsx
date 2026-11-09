import { SectionHeading } from '../components/SectionHeading'

const steps = [
  ['01', 'Understand', 'Learn about business objectives, technical requirements, and workforce needs.'],
  ['02', 'Align', 'Identify suitable service options, skills, and potential approaches.'],
  ['03', 'Deliver', 'Coordinate the agreed technology or talent solution.'],
  ['04', 'Evolve', 'Support ongoing collaboration and changing requirements where agreed.'],
]

export function ApproachSection() {
  return <section className="section approach-section" id="approach"><div className="wrap"><div className="approach-heading"><SectionHeading eyebrow="A clear way forward" title="From first conversation to next step" copy="A straightforward process keeps the work focused and the collaboration clear."/><span className="approach-graphic" aria-hidden="true"><i/><i/><i/><i/></span></div><div className="steps">{steps.map(([number,title,body])=><article className="step" key={number}><span className="step-number">{number}</span><span className="step-connector"/><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
}
