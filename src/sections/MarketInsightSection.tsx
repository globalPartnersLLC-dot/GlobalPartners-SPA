import { ArrowRight, ArrowUpRight, CheckCircle2, Cpu, Users, Laptop, BarChart3, ShieldCheck, Zap } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import Stepper, { Step } from '../components/Stepper'

const pillars = [
  {
    id: 'digital-partner',
    title: 'An End-to-End Digital Partner',
    subtitle: 'Thriving in modern digital business environments',
    icon: Cpu,
    color: '#315cf5',
    summary:
      'Organizations require a technology partner they can rely on to steer them through complex digital initiatives. We bring the architectural skills, enterprise platform expertise, and execution resources to transform your IT roadmaps—accelerating speed-to-market, optimizing operational efficiency, and maximizing ROI.',
    bulletPoints: [
      'Cloud Architecture & Infrastructure (AWS, Hybrid)',
      'Enterprise Applications (SAP, Workday, Oracle, Salesforce)',
      'DevOps CI/CD Pipelines & Agile Engineering',
      'System Integration, Middleware & Boomi Workflows',
    ],
    ctaText: 'Explore Technology Services',
    ctaLink: '/services/',
    stat: '40% Faster',
    statLabel: 'Deployment cycles through modern cloud and DevOps practices',
  },
  {
    id: 'skills-gap',
    title: 'Addressing the Skills Gap',
    subtitle: 'Building the workforce for resilience and disruption',
    icon: Users,
    color: '#10b981',
    summary:
      'Emerging technologies like automation, cloud native systems, and AI have moved into mainstream adoption at unprecedented velocity. Organizations are urgently seeking specialized talent to meet changing roles. We bridge the talent shortage with rigorously vetted IT professionals ready to contribute immediately.',
    bulletPoints: [
      'Niche Enterprise Platform Specialists (Kronos/UKG, ADP, SAP)',
      'Contract, Contract-to-Hire & Direct Placement',
      'Dedicated Project Squads for Time-Critical Milestones',
      'Targeted Corporate Upskilling & Team Enablement',
    ],
    ctaText: 'Explore IT Staffing Services',
    ctaLink: '/services/',
    stat: '87% Impact',
    statLabel: 'Of companies face skills gaps; our talent models bridge the divide',
  },
  {
    id: 'digital-workplace',
    title: 'Transforming the Digital Workplace',
    subtitle: 'Empowering employee experience and operational integrity',
    icon: Laptop,
    color: '#f59e0b',
    summary:
      'Employee expectations and workplace dynamics have undergone structural shifts. As distributed and hybrid models become standard, organizations must ensure they possess the right systems, automated workflows, and data security to keep employees productive, collaborative, and motivated.',
    bulletPoints: [
      'Workforce Management & Human Capital Systems',
      'Secure Remote Infrastructure & Identity Governance',
      'Collaboration Toolchains & Workflow Automation',
      'Continuous Platform Optimization & SLA Support',
    ],
    ctaText: 'Explore Digital Workforce Support',
    ctaLink: '/services/',
    stat: '100% Continuity',
    statLabel: 'Secure, productive digital environments across distributed teams',
  },
]

export function MarketInsightSection() {
  return (
    <section className="section market-insight-section" id="market-perspective">
      <div className="wrap">
        {/* Top Perspective Header */}
        <div className="market-insight-intro">
          <SectionHeading
            eyebrow="Market Context &amp; Strategic Vision"
            title="Digital for a successful today — and a sustainable tomorrow"
            copy="As organizations around the globe navigate changing operating environments, adoption of cloud platforms and digital business models has accelerated more than ever. We help businesses connect enterprise technology with the specialized talent required to move work forward."
          />
        </div>

        {/* Industry Research Callout Cards (Inspired by McKinsey research cited on Golden Pegasus) */}
        <div className="research-callouts-grid" aria-label="Industry research insights">
          <div className="research-callout-card">
            <div className="research-callout-badge">
              <Zap size={15} />
              <span>Industry Benchmark</span>
            </div>
            <blockquote>
              “Adoption of digital technologies has speeded up by several years, and many of these structural changes are here for the long haul.”
            </blockquote>
            <div className="research-source">
              <strong>McKinsey &amp; Company</strong>
              <span>Global Digital Transformation Survey</span>
            </div>
          </div>

          <div className="research-callout-card">
            <div className="research-callout-badge accent-gold">
              <BarChart3 size={15} />
              <span>Workforce Reality</span>
            </div>
            <blockquote>
              “87% of companies are experiencing or expecting a skills gap in the workforce, but only 50% have a clear sense of how to address it.”
            </blockquote>
            <div className="research-source">
              <strong>McKinsey Insights</strong>
              <span>Future of Workforce &amp; Enterprise Skills</span>
            </div>
          </div>

          <div className="research-callout-card highlight-card">
            <div className="research-callout-badge accent-blue">
              <ShieldCheck size={15} />
              <span>The Global Partners Advantage</span>
            </div>
            <blockquote>
              “We combine end-to-end technology consulting with precision talent delivery—solving immediate skills deficits while future-proofing platform investments.”
            </blockquote>
            <div className="research-source">
              <strong>Global Partners LLC</strong>
              <span>Delaware, USA · Serving Leading Enterprises</span>
            </div>
          </div>
        </div>

        {/* The 3 Strategic Transformation Pillars */}
        <div className="strategic-pillars-block">
          <div className="pillars-nav-header">
            <div>
              <p className="eyebrow"><span />Strategic Pillars</p>
              <h3>How we steer our clients forward</h3>
            </div>
            <p className="pillars-nav-copy">
              Select an area below to see how our combined technology and talent capabilities address your key business challenges.
            </p>
          </div>

          <Stepper
            initialStep={1}
            indicator="numbers"
            orientation="horizontal"
            transition="slide"
            linear={false}
            showFooter={true}
            backButtonText="Previous"
            nextButtonText="Next Step"
            completeButtonText="Finish"
            theme="light"
            accentColor="#4169FF"
            frame={false}
            radius={16}
            width="100%"
            className="gp-pillars-stepper"
            completedContent={
              <div className="pillar-complete-panel">
                <div className="pillar-complete-icon">
                  <CheckCircle2 size={28} />
                </div>
                <h4>Ready to align technology and talent?</h4>
                <p>
                  Across digital architecture, specialized IT staffing, and modern workplace enablement, Global Partners helps you move from strategy to reliable execution.
                </p>
                <div className="pillar-actions">
                  <a className="button button-primary" href="/contact/">
                    Schedule Consultation <ArrowUpRight size={16} />
                  </a>
                  <a className="button button-quiet" href="/services/">
                    Explore All Services <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            }
          >
            {pillars.map((pillar) => {
              const IconComponent = pillar.icon
              return (
                <Step key={pillar.id} title={pillar.title}>
                  <div className="pillar-content-panel">
                    <div className="pillar-content-left">
                      <div className="pillar-header-badge">
                        <span className="pillar-badge-icon" style={{ backgroundColor: `${pillar.color}15`, color: pillar.color }}>
                          <IconComponent size={22} />
                        </span>
                        <div>
                          <span className="pillar-subtitle">{pillar.subtitle}</span>
                          <h4>{pillar.title}</h4>
                        </div>
                      </div>

                      <p className="pillar-summary">{pillar.summary}</p>

                      <div className="pillar-checklist">
                        <h5>Key Capabilities &amp; Focus Areas:</h5>
                        <ul>
                          {pillar.bulletPoints.map((point) => (
                            <li key={point}>
                              <span className="check-bullet" style={{ color: pillar.color }}>✓</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pillar-actions">
                        <a className="button button-primary" href={pillar.ctaLink}>
                          {pillar.ctaText} <ArrowRight size={16} />
                        </a>
                        <a className="button button-quiet" href="/contact/">
                          Schedule Consultation <ArrowUpRight size={16} />
                        </a>
                      </div>
                    </div>

                    <div className="pillar-content-right">
                      <div className="pillar-stat-box" style={{ borderTopColor: pillar.color }}>
                        <span className="pillar-stat-number" style={{ color: pillar.color }}>
                          {pillar.stat}
                        </span>
                        <p className="pillar-stat-label">{pillar.statLabel}</p>
                      </div>

                      <div className="pillar-preview-note">
                        <strong>Why It Matters Now</strong>
                        <p>
                          Technology platforms only create leverage when supported by people who understand how to configure, integrate, and scale them. Global Partners unites technical depth with human capability.
                        </p>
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
