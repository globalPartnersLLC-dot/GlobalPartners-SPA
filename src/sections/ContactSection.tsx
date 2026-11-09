import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, MapPin, Briefcase, ExternalLink } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { SectionHeading } from '../components/SectionHeading'

export interface ContactSectionProps {
  id?: string
  eyebrow?: string
  title?: string
  copy?: string
  prefilledService?: string
  prefilledMessage?: string
  jobTitle?: string
  jobRefCode?: string
  googleFormOpened?: boolean
}

type FormFields = { name: string; email: string; company: string; service: string; message: string }
type Errors = Partial<Record<keyof FormFields, string>>

function validate(values: FormFields): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address.'
  if (!values.message.trim()) errors.message = 'Please provide a message or brief overview.'
  return errors
}

export function ContactSection({
  id = 'contact',
  eyebrow = 'Start a conversation',
  title = 'Tell us what you’re working toward',
  copy = 'Whether you’re exploring a technology initiative or looking for the right talent, share a few details and choose the closest service area.',
  prefilledService,
  prefilledMessage,
  jobTitle,
  jobRefCode,
  googleFormOpened = false,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormFields>(() => ({
    name: '',
    email: '',
    company: '',
    service: prefilledService || '',
    message: prefilledMessage || '',
  }))
  const [errors, setErrors] = useState<Errors>({})
  const [notice, setNotice] = useState('')
  const [sent, setSent] = useState(false)

  // Update fields when prefilled props change (e.g. user clicked Apply on a job)
  useEffect(() => {
    if (prefilledService || prefilledMessage || jobTitle) {
      setValues(current => ({
        ...current,
        service: prefilledService || (jobTitle ? 'Careers / Job Application' : current.service),
        message: prefilledMessage || (jobTitle ? `Application for ${jobTitle} (${jobRefCode || 'Direct Application'}).\n\nI have accessed the Google Form application. Brief summary of my experience & LinkedIn profile:\n` : current.message),
      }))
    }
  }, [prefilledService, prefilledMessage, jobTitle, jobRefCode])

  // Also read URL query params if present (e.g. ?service=Careers&job=...)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      const params = new URLSearchParams(window.location.search)
      const qJob = params.get('job')
      const qService = params.get('service')
      if (qJob || qService) {
        setValues(current => ({
          ...current,
          service: qService || (qJob ? 'Careers / Job Application' : current.service),
          message: qJob ? `Application for ${qJob}.\n\nBrief background & LinkedIn profile:\n` : current.message,
        }))
      }
    }
  }, [])

  const update = (key: keyof FormFields, value: string) => {
    setValues(current => ({ ...current, [key]: value }))
    setErrors(current => ({ ...current, [key]: undefined }))
    setNotice('')
    setSent(false)
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setNotice('Please review the highlighted fields and try again.')
      setSent(false)
      document.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus()
      return
    }
    if (siteConfig.contactEmail) {
      const subject = encodeURIComponent(
        jobTitle
          ? `Application: ${jobTitle} - ${values.name}`
          : `Website inquiry: ${values.service || 'General'}`
      )
      const body = encodeURIComponent(
        `Name: ${values.name}\nEmail: ${values.email}\nCompany/Affiliation: ${values.company || 'Not provided'}\nCategory: ${values.service || 'Not specified'}\n\n${values.message}`
      )
      window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`
      setSent(false)
      setNotice('Your email client has been opened with your details. Send it there to complete submission.')
    } else {
      setSent(true)
      setNotice('Your information is valid and ready. In production, this submits directly to the configured recruitment and inquiry endpoint.')
    }
  }

  return (
    <section className="section contact-section" id={id}>
      <div className="wrap contact-layout">
        <div className="contact-intro">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            copy={copy}
          />
          <div className="contact-address">
            <span className="address-icon"><MapPin size={19} /></span>
            <div>
              <b>{siteConfig.legalName}</b>
              <p>{siteConfig.address[0]}<br />{siteConfig.address[1]}</p>
              <a href={siteConfig.mapUrl} target="_blank" rel="noreferrer">
                Get directions <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <p className="contact-note">
            We respect your privacy. Details submitted are used exclusively by our recruiting and management team to evaluate mutual fit.
          </p>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          {jobTitle && (
            <div className="job-apply-banner" role="status">
              <div className="job-apply-badge">
                <Briefcase size={16} />
                <span>Applying for: <strong>{jobTitle}</strong></span>
              </div>
              <p>
                {googleFormOpened
                  ? 'The official Google Form application was opened in a new tab. You can also submit your details or introduction below.'
                  : 'You can submit your application details below or use our official Google Form application.'}
              </p>
              <a
                href={siteConfig.careersGoogleFormUrl}
                target="_blank"
                rel="noreferrer"
                className="google-form-pill-link"
              >
                Open Google Form Application <ExternalLink size={13} />
              </a>
            </div>
          )}

          <div className="form-heading">
            <span>01 <i>/</i> 02</span>
            <h3>{jobTitle ? 'Candidate Application Details' : 'Tell us about your plans'}</h3>
            <p>Fields marked with * are required.</p>
          </div>

          <div className="form-grid">
            <label className="field" htmlFor="name">
              Full Name <b>*</b>
              <input
                id="name"
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={e => update('name', e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                placeholder="Jane Doe"
              />
              {errors.name && <small id="name-error" className="field-error">{errors.name}</small>}
            </label>

            <label className="field" htmlFor="email">
              Email Address <b>*</b>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={e => update('email', e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                placeholder="jane@example.com"
              />
              {errors.email && <small id="email-error" className="field-error">{errors.email}</small>}
            </label>

            <label className="field" htmlFor="company">
              {jobTitle ? 'Current Company / Location' : 'Company'}
              <input
                id="company"
                name="company"
                autoComplete="organization"
                value={values.company}
                onChange={e => update('company', e.target.value)}
                placeholder={jobTitle ? 'e.g. Current Employer / City, State' : 'Your organization'}
              />
            </label>

            <label className="field" htmlFor="service">
              Area of Interest
              <select
                id="service"
                name="service"
                value={values.service}
                onChange={e => update('service', e.target.value)}
              >
                <option value="">Select an area</option>
                <option value="Careers / Job Application">Careers / Job Application</option>
                <option value="Technology Consulting">Technology Consulting</option>
                <option value="IT Staffing">IT Staffing</option>
                <option value="Digital Workforce Solutions">Digital Workforce Solutions</option>
                <option value="Corporate Training">Corporate Training</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label className="field field-wide" htmlFor="message">
              {jobTitle ? 'Cover Note / Key Qualifications / Profile Links *' : 'Message *'}
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={e => update('message', e.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                placeholder={
                  jobTitle
                    ? 'Highlight relevant platform experience, availability, and include your LinkedIn or portfolio URL…'
                    : 'A few details about the work or inquiry you have in mind…'
                }
              />
              {errors.message && <small id="message-error" className="field-error">{errors.message}</small>}
            </label>
          </div>

          <div className="form-submit">
            <button className="button button-primary" type="submit">
              {jobTitle ? 'Submit Application' : 'Send inquiry'} <ArrowUpRight size={17} />
            </button>
            <span>
              {jobTitle
                ? 'Your submission is forwarded directly to our Talent Acquisition squad.'
                : 'Your information stays with this form until you choose a delivery option.'}
            </span>
          </div>

          {notice && (
            <p className={`form-notice ${sent ? 'form-success' : ''}`} role="status">
              {sent && <CheckCircle2 size={17} />}
              <span>{notice}</span>
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
