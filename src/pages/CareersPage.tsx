import { useState } from 'react'
import {
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Sparkles,
  Layers,
  FileText,
  UserCheck,
  Send,
  Building,
} from 'lucide-react'
import { PageIntro } from '../components/PageIntro'
import { ContactSection } from '../sections/ContactSection'
import { jobOpportunities } from '../data/careersData'
import { siteConfig } from '../data/siteConfig'

export function CareersPage() {
  const [selectedDept, setSelectedDept] = useState<string>('All')
  const [expandedJobId, setExpandedJobId] = useState<string | null>(jobOpportunities[0]?.id || null)
  const [appliedJob, setAppliedJob] = useState<{ title: string; refCode: string } | null>(null)
  const [formOpenedAlert, setFormOpenedAlert] = useState(false)

  // Unique departments for filter tabs
  const departments = ['All', ...Array.from(new Set(jobOpportunities.map(j => j.department)))]

  const filteredJobs = selectedDept === 'All'
    ? jobOpportunities
    : jobOpportunities.filter(j => j.department === selectedDept)

  const toggleExpand = (jobId: string) => {
    setExpandedJobId(current => (current === jobId ? null : jobId))
  }

  // Dual action: Launch Google Form in new tab + smooth redirect/scroll to Contact form
  const handleApply = (title: string, refCode: string) => {
    setAppliedJob({ title, refCode })
    setFormOpenedAlert(true)

    // 1. Open official Google Form in a new tab
    if (siteConfig.careersGoogleFormUrl) {
      window.open(siteConfig.careersGoogleFormUrl, '_blank', 'noopener,noreferrer')
    }

    // 2. Smoothly scroll down to contact / application section
    const contactElem = document.getElementById('apply-contact-section')
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <PageIntro
        eyebrow="Careers at Global Partners"
        title="Bring your curiosity. Build what’s next."
        copy="We connect specialized engineers, architects, and platform consultants with mission-critical enterprise transformations. Explore active career opportunities across cloud, enterprise ERP, and digital workforce systems."
      />

      {/* Culture & Employee Value Proposition Strip */}
      <section className="careers-benefits-strip" aria-label="Why work with Global Partners">
        <div className="wrap careers-benefits-grid">
          <div className="careers-benefit-item">
            <span className="benefit-icon"><Sparkles size={20} /></span>
            <div>
              <strong>People-First Development</strong>
              <p>Continuous learning programs, mentorship, and platform upskilling certifications.</p>
            </div>
          </div>

          <div className="careers-benefit-item">
            <span className="benefit-icon"><Layers size={20} /></span>
            <div>
              <strong>Modern Platform Stack</strong>
              <p>High-impact engagements across AWS, SAP, Workday, Boomi, UKG, and modern web architectures.</p>
            </div>
          </div>

          <div className="careers-benefit-item">
            <span className="benefit-icon"><Building size={20} /></span>
            <div>
              <strong>Enterprise Client Scale</strong>
              <p>Solve sophisticated business challenges alongside Fortune 500 and high-growth industry leaders.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process Stepper */}
      <section className="careers-stepper-section">
        <div className="wrap">
          <div className="stepper-header">
            <p className="eyebrow"><span />Our Application Flow</p>
            <h3>How to apply in 3 simple steps</h3>
          </div>

          <div className="stepper-cards">
            <div className="step-card">
              <span className="step-badge">Step 1</span>
              <FileText size={22} className="step-icon" />
              <h4>Explore &amp; Review JD</h4>
              <p>Review the job requirements, responsibilities, and technical stack below.</p>
            </div>

            <div className="step-card highlight">
              <span className="step-badge">Step 2</span>
              <ExternalLink size={22} className="step-icon" />
              <h4>Complete Google Form</h4>
              <p>Click &ldquo;Apply Now&rdquo; to launch our official candidate submission Google Form.</p>
            </div>

            <div className="step-card">
              <span className="step-badge">Step 3</span>
              <UserCheck size={22} className="step-icon" />
              <h4>Connect with Talent Squad</h4>
              <p>Submit your direct intro below; our team reviews applications within 48 hours.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Job Opportunities Section */}
      <section className="section open-positions-section" id="open-positions">
        <div className="wrap">
          <div className="jobs-header-row">
            <div>
              <p className="eyebrow"><span />Opportunities ({jobOpportunities.length})</p>
              <h2>Current Openings</h2>
              <p className="jobs-header-sub">
                Select any opening below to inspect the complete Job Description, requirements, and qualifications.
              </p>
            </div>

            {/* Department Filter Tabs */}
            <div className="job-dept-filters" role="tablist" aria-label="Filter job openings by department">
              {departments.map(dept => (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={selectedDept === dept}
                  className={`job-filter-pill ${selectedDept === dept ? 'active' : ''}`}
                  onClick={() => setSelectedDept(dept)}
                >
                  {dept}
                  {dept === 'All' && ` (${jobOpportunities.length})`}
                </button>
              ))}
            </div>
          </div>

          {/* Job Listings Grid */}
          <div className="job-listings-list">
            {filteredJobs.map(job => {
              const isExpanded = expandedJobId === job.id
              return (
                <article className={`job-card ${isExpanded ? 'expanded' : ''}`} key={job.id}>
                  <div className="job-card-summary">
                    <div className="job-title-block">
                      <div className="job-badge-row">
                        <span className="job-dept-badge">{job.department}</span>
                        <span className="job-ref-badge">{job.refCode}</span>
                        <span className="job-type-badge">{job.employmentType}</span>
                      </div>
                      <h3>{job.title}</h3>
                    </div>

                    <div className="job-meta-row">
                      <span className="job-meta-item">
                        <MapPin size={14} />
                        {job.location} ({job.workplaceType})
                      </span>
                      <span className="job-meta-item">
                        <Briefcase size={14} />
                        {job.experienceLevel}
                      </span>
                      <span className="job-meta-item">
                        <Clock size={14} />
                        {job.postedDate}
                      </span>
                    </div>

                    <p className="job-short-desc">{job.summary}</p>

                    <div className="job-tags-row">
                      {job.tags.map(tag => (
                        <span className="job-tag-pill" key={tag}>{tag}</span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="job-card-actions">
                      <button
                        type="button"
                        className="button button-primary apply-now-btn"
                        onClick={() => handleApply(job.title, job.refCode)}
                      >
                        Apply Now <ArrowRight size={16} />
                      </button>

                      <a
                        href={siteConfig.careersGoogleFormUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="button button-quiet gform-direct-btn"
                      >
                        Google Form Application <ExternalLink size={14} />
                      </a>

                      <button
                        type="button"
                        className="jd-toggle-btn"
                        onClick={() => toggleExpand(job.id)}
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? (
                          <>Hide Details <ChevronUp size={16} /></>
                        ) : (
                          <>View Full JD <ChevronDown size={16} /></>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expandable Comprehensive Job Description */}
                  {isExpanded && (
                    <div className="job-jd-drawer">
                      <div className="jd-section">
                        <h4>Key Responsibilities</h4>
                        <ul className="jd-bullets">
                          {job.responsibilities.map((item, idx) => (
                            <li key={idx}>
                              <CheckCircle2 size={15} className="jd-bullet-icon" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="jd-section">
                        <h4>Required Qualifications &amp; Background</h4>
                        <ul className="jd-bullets">
                          {job.qualifications.map((item, idx) => (
                            <li key={idx}>
                              <CheckCircle2 size={15} className="jd-bullet-icon" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {job.niceToHave && job.niceToHave.length > 0 && (
                        <div className="jd-section">
                          <h4>Preferred / Nice-to-Have</h4>
                          <ul className="jd-bullets">
                            {job.niceToHave.map((item, idx) => (
                              <li key={idx}>
                                <CheckCircle2 size={15} className="jd-bullet-icon accent-bullet" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="jd-footer-cta">
                        <div>
                          <strong>Ready to apply for this opening?</strong>
                          <p>We review applications on a rolling basis. Applying opens our official Google Form and pre-fills your contact details.</p>
                        </div>
                        <button
                          type="button"
                          className="button button-primary"
                          onClick={() => handleApply(job.title, job.refCode)}
                        >
                          Apply for {job.title} <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>

          {/* General Application Banner */}
          <div className="general-app-card">
            <div>
              <span className="general-app-mark">GP</span>
              <div>
                <h3>Don’t see your exact role listed?</h3>
                <p>
                  We are constantly expanding our consultant squads and talent network across cloud engineering, SAP, UKG, Workday, and enterprise integration. Send us an open application.
                </p>
              </div>
            </div>
            <div className="general-app-btns">
              <a
                href={siteConfig.careersGoogleFormUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-primary"
              >
                Submit via Google Form <ExternalLink size={15} />
              </a>
              <button
                type="button"
                className="button button-quiet"
                onClick={() => handleApply('General Talent Application', 'GP-GEN-TALENT')}
              >
                Direct Inquiry <Send size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section dedicated for Applications / Inquiries */}
      <div id="apply-contact-section">
        <ContactSection
          id="contact"
          eyebrow="Application &amp; Talent Direct Contact"
          title={appliedJob ? `Apply: ${appliedJob.title}` : 'Submit Your Details to Talent Acquisition'}
          copy="Complete the candidate overview below to connect directly with our hiring managers. If you clicked Apply above, the official Google Form has also been launched in your browser."
          jobTitle={appliedJob?.title}
          jobRefCode={appliedJob?.refCode}
          googleFormOpened={formOpenedAlert}
        />
      </div>
    </>
  )
}
