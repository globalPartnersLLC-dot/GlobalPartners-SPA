import { BriefcaseBusiness, GraduationCap, Network, Workflow } from 'lucide-react'

const items = [
  { Icon: Network, label: 'Technology consulting' },
  { Icon: BriefcaseBusiness, label: 'IT staffing' },
  { Icon: Workflow, label: 'Digital workforce' },
  { Icon: GraduationCap, label: 'Corporate training' },
]

export function HighlightsSection() {
  return <section className="capabilities-strip" aria-label="Our capabilities"><div className="wrap capability-row">{items.map(({ Icon, label }, index) => <div className="capability" key={label}><span className="capability-icon"><Icon size={19} strokeWidth={1.7}/></span><span>{label}</span>{index < 3 && <i aria-hidden="true"/>}</div>)}</div></section>
}
