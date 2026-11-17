import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Cpu,
  RefreshCw,
  TrendingUp,
  Users2,
  Zap,
} from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import Stepper, { Step } from '../components/Stepper'
import { useScrollReveal } from '../components/animations'

const journeyStages = [
  {
    number: '01',
    stepTitle: 'Understand the Business',
    badge: 'Stage 01 · Strategic Discovery',
    title: 'Understand the Business',
    tagline: 'Start with business context, understand priorities, and identify actual challenges.',
    description:
      'We start by listening closely to your executive and technical stakeholders. Rather than proposing generic toolsets, we evaluate your operational reality, current-state architecture, and true constraints to define clear, measurable priorities.',
    icon: Compass,
    deliverables: [
      'Comprehensive stakeholder and operational discovery',
      'Architecture, toolchain, and process assessment',
      'Problem framing and shared success metrics',
      'Prioritized, risk-mitigated delivery roadmap',
    ],
    highlight: 'Listening first, solutioning second',
    focusArea: 'Context & Alignment',
  },
  {
    number: '02',
    stepTitle: 'Connect People & Tech',
    badge: 'Stage 02 · Capability Alignment',
    title: 'Connect People and Technology',
    tagline: 'Align the right talent, platforms, and capabilities with business requirements.',
    description:
      'Enterprise systems succeed only when paired with skilled people who know how to build and maintain them. We connect your team with specialized talent squads and proven platforms tailored specifically to your technology stack.',
    icon: Cpu,
    deliverables: [
      'Precision talent deployment across critical skill gaps',
      'Enterprise platform alignment (Cloud, ERP, CRM, HCM)',
      'Vetted engineering squads ready for immediate impact',
      'Frictionless onboarding into your internal toolchains',
    ],
    highlight: 'Specialized talent + enterprise architecture',
    focusArea: 'Talent & Platform Synergy',
  },
  {
    number: '03',
    stepTitle: 'Build Collaboratively',
    badge: 'Stage 03 · Agile Execution',
    title: 'Build Collaboratively',
    tagline: 'Keep communication and collaboration active throughout the engagement.',
    description:
      'We operate as an integrated partner alongside your in-house leaders. Transparent sprint cadences, regular demonstrations, and proactive milestone tracking ensure that progress is continuously visible and aligned with your expectations.',
    icon: Users2,
    deliverables: [
      'Sprint-based delivery with shared backlog visibility',
      'Automated CI/CD pipelines and engineering rigor',
      'Collaborative problem-solving and open governance',
      'Continuous knowledge transfer and documentation',
    ],
    highlight: 'Shared ownership & steady velocity',
    focusArea: 'Transparent Collaboration',
  },
  {
    number: '04',
    stepTitle: 'Deliver Progress',
    badge: 'Stage 04 · Sustainable Outcomes',
    title: 'Deliver Measurable Progress',
    tagline: 'Focus on practical outcomes, sustainable improvements, and continued progress.',
    description:
      'Our commitment extends beyond go-live to organizational autonomy and long-term momentum. We ensure stable production releases, structured team upskilling, and tangible business ROI that continues long after the initial rollout.',
    icon: TrendingUp,
    deliverables: [
      'Production stabilization and SLA performance tracking',
      'Formal team enablement and handover workshops',
      'Measurable operational efficiency and business ROI',
      'Ongoing advisory support and continuous improvement',
    ],
    highlight: 'Measurable results & long-term capability',
    focusArea: 'Durable Impact',
  },
]

export function WhyUsPreviewSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>()
  const [journeyKey, setJourneyKey] = useState(0)

  return (
    <section className="section why-preview-section" id="client-journey" ref={ref}>
      <div className="wrap">
        <div className={`why-preview-heading reveal-on-scroll ${isVisible ? 'in-view' : ''}`}>
          <SectionHeading
            eyebrow="Client Journey &amp; Approach"
            title="A thoughtful partner for what comes next"
            copy="Our approach starts with listening, clear priorities, and a practical view of the people and systems involved."
          />
          <a className="why-heading-cta" href="/why-us/">
            <span>Get to know our approach</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className={`journey-stepper-container reveal-on-scroll ${isVisible ? 'in-view' : ''}`}>
          <Stepper
            key={journeyKey}
            initialStep={1}
            indicator="numbers"
            orientation="horizontal"
            transition="slide"
            linear={false}
            showFooter={true}
            backButtonText="Previous Stage"
            nextButtonText="Next Stage"
            completeButtonText="Complete Journey"
            theme="light"
            accentColor="#345CFF"
            frame={false}
            radius={18}
            width="100%"
            className="gp-journey-stepper"
            completedContent={
              <div className="journey-complete-card">
                <div className="journey-complete-icon-bubble">
                  <CheckCircle2 size={32} />
                </div>
                <div className="journey-complete-badge">
                  <Zap size={14} />
                  <span>The Global Partners Commitment</span>
                </div>
                <h3>Partnership built for what comes next</h3>
                <p>
                  From strategic discovery through collaborative execution and long-term enablement,
                  we bring the technological capability and specialized talent required to move your
                  business forward with confidence.
                </p>
                <div className="journey-complete-actions">
                  <a href="/contact/" className="journey-complete-btn primary">
                    <span>Start a conversation</span>
                    <ArrowRight size={16} />
                  </a>
                  <a href="/why-us/" className="journey-complete-btn secondary">
                    <span>Explore full methodology</span>
                    <ArrowUpRight size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setJourneyKey((k) => k + 1)}
                    className="journey-reset-btn"
                  >
                    <RefreshCw size={14} />
                    <span>Review journey again</span>
                  </button>
                </div>
              </div>
            }
          >
            {journeyStages.map((stage) => {
              const StageIcon = stage.icon
              return (
                <Step key={stage.number} title={stage.stepTitle}>
                  <div className="journey-stage-panel">
                    <div className="journey-stage-body">
                      <div className="journey-stage-meta">
                        <span className="journey-stage-badge">{stage.badge}</span>
                        <span className="journey-focus-pill">{stage.focusArea}</span>
                      </div>

                      <h3 className="journey-stage-heading">{stage.title}</h3>
                      <p className="journey-stage-tagline">{stage.tagline}</p>
                      <p className="journey-stage-copy">{stage.description}</p>

                      <div className="journey-deliverables-block">
                        <h4 className="journey-deliverables-title">Key Milestones &amp; Focus Areas:</h4>
                        <div className="journey-deliverables-grid">
                          {stage.deliverables.map((item) => (
                            <div key={item} className="journey-deliverable-item">
                              <span className="journey-deliverable-check">
                                <CheckCircle2 size={16} />
                              </span>
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="journey-stage-sidebar">
                      <div className="journey-stage-card">
                        <div className="journey-stage-icon-wrap">
                          <StageIcon size={28} />
                        </div>
                        <span className="journey-card-step-num">{stage.number}</span>
                        <div className="journey-card-metric">
                          <strong>Guiding Principle</strong>
                          <p>“{stage.highlight}”</p>
                        </div>
                        <div className="journey-card-support">
                          <span>Collaborative Engagement</span>
                          <strong>Enterprise consulting + Specialized IT staffing</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </Step>
              )
            })}
          </Stepper>
        </div>
      </div>
    </section>
  )
}
