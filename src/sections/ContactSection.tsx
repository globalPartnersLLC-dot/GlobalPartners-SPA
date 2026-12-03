import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Loader2,
  MapPin,
} from 'lucide-react'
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

type FormFields = {
  name: string
  email: string
  company: string
  area_of_interest: string
  message: string
}
type Errors = Partial<Record<keyof FormFields, string>>
type NoticeType = 'idle' | 'loading' | 'success' | 'error'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const SUCCESS_MESSAGE =
  'Thank you for contacting Global Partners. Your enquiry has been submitted successfully. Our team will get back to you soon.'

function validate(values: FormFields): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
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
    area_of_interest: prefilledService || '',
    message: prefilledMessage || '',
  }))
  const [botcheck, setBotcheck] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [notice, setNotice] = useState('')
  const [noticeType, setNoticeType] = useState<NoticeType>('idle')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  // Update fields when prefilled props change (e.g. user clicked Apply on a job)
  useEffect(() => {
    if (prefilledService || prefilledMessage || jobTitle) {
      setValues((current) => ({
        ...current,
        area_of_interest:
          prefilledService || (jobTitle ? 'Careers / Job Application' : current.area_of_interest),
        message:
          prefilledMessage ||
          (jobTitle
            ? `Application for ${jobTitle} (${jobRefCode || 'Direct Application'}).\n\nI have accessed the Google Form application. Brief summary of my experience & LinkedIn profile:\n`
            : current.message),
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
        setValues((current) => ({
          ...current,
          area_of_interest:
            qService || (qJob ? 'Careers / Job Application' : current.area_of_interest),
          message: qJob
            ? `Application for ${qJob}.\n\nBrief background & LinkedIn profile:\n`
            : current.message,
        }))
      }
    }
  }, [])

  const update = (key: keyof FormFields, value: string) => {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    if (noticeType !== 'loading') {
      setNotice('')
      setNoticeType('idle')
    }
    setSent(false)
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitting) return

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setNotice('Please review the highlighted fields and try again.')
      setNoticeType('error')
      setSent(false)
      document.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus()
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
    if (!accessKey) {
      setNotice('Enquiry service is not configured. Please verify VITE_WEB3FORMS_ACCESS_KEY and try again.')
      setNoticeType('error')
      setSent(false)
      return
    }

    setIsSubmitting(true)
    setSent(false)
    setNoticeType('loading')
    setNotice('Sending your enquiry...')

    const trimmedEmail = values.email.trim()
    const payload: Record<string, string | boolean> = {
      access_key: accessKey,
      subject: 'New Enquiry – Global Partners Website',
      from_name: 'Global Partners Website',
      replyto: trimmedEmail,
      name: values.name.trim(),
      email: trimmedEmail,
      company: values.company.trim(),
      area_of_interest: values.area_of_interest,
      message: values.message.trim(),
      botcheck,
    }

    if (jobTitle) {
      payload.job_title = jobTitle
      payload.job_reference = jobRefCode || 'Direct Application'
    }

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      let data: { success?: boolean; message?: string } | null = null
      try {
        data = await response.json()
      } catch {
        data = null
      }

      if (response.ok && data?.success) {
        setSent(true)
        setNoticeType('success')
        setNotice(SUCCESS_MESSAGE)
        setErrors({})
        setBotcheck(false)
        setValues({
          name: '',
          email: '',
          company: '',
          area_of_interest: '',
          message: '',
        })
      } else {
        setSent(false)
        setNoticeType('error')
        setNotice(
          data?.message ||
            'Unable to send your enquiry right now. Please review your details and try again.'
        )
      }
    } catch {
      setSent(false)
      setNoticeType('error')
      setNotice(
        'A network error occurred while sending your enquiry. Please check your connection and try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="section contact-section" id={id}>
      <div className="wrap contact-layout">
        <div className="contact-intro">
          <SectionHeading eyebrow={eyebrow} title={title} copy={copy} />
          <div className="contact-address">
            <span className="address-icon">
              <MapPin size={19} />
            </span>
            <div>
              <b>{siteConfig.legalName}</b>
              <p>
                {siteConfig.address[0]}
                <br />
                {siteConfig.address[1]}
              </p>
              <a href={siteConfig.mapUrl} target="_blank" rel="noreferrer">
                Get directions <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <p className="contact-note">
            We respect your privacy. Details submitted are used exclusively by our recruiting and
            management team to evaluate mutual fit.
          </p>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          <input
            type="checkbox"
            name="botcheck"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            style={{ display: 'none' }}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          {jobTitle && (
            <div className="job-apply-banner" role="status">
              <div className="job-apply-badge">
                <Briefcase size={16} />
                <span>
                  Applying for: <strong>{jobTitle}</strong>
                </span>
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
            <span>
              {sent ? '02' : '01'} <i>/</i> 02
            </span>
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
                required
                value={values.name}
                onChange={(e) => update('name', e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                placeholder="Jane Doe"
                disabled={isSubmitting}
              />
              {errors.name && (
                <small id="name-error" className="field-error">
                  {errors.name}
                </small>
              )}
            </label>

            <label className="field" htmlFor="email">
              Email Address <b>*</b>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={(e) => update('email', e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                placeholder="jane@example.com"
                disabled={isSubmitting}
              />
              {errors.email && (
                <small id="email-error" className="field-error">
                  {errors.email}
                </small>
              )}
            </label>

            <label className="field" htmlFor="company">
              {jobTitle ? 'Current Company / Location' : 'Company'}
              <input
                id="company"
                name="company"
                autoComplete="organization"
                value={values.company}
                onChange={(e) => update('company', e.target.value)}
                placeholder={
                  jobTitle ? 'e.g. Current Employer / City, State' : 'Your organization'
                }
                disabled={isSubmitting}
              />
            </label>

            <label className="field" htmlFor="area_of_interest">
              Area of Interest
              <select
                id="area_of_interest"
                name="area_of_interest"
                value={values.area_of_interest}
                onChange={(e) => update('area_of_interest', e.target.value)}
                disabled={isSubmitting}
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
                required
                value={values.message}
                onChange={(e) => update('message', e.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                placeholder={
                  jobTitle
                    ? 'Highlight relevant platform experience, availability, and include your LinkedIn or portfolio URL…'
                    : 'A few details about the work or inquiry you have in mind…'
                }
                disabled={isSubmitting}
              />
              {errors.message && (
                <small id="message-error" className="field-error">
                  {errors.message}
                </small>
              )}
            </label>
          </div>

          <div className="form-submit">
            <button
              className="button button-primary"
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={17} className="form-spinner" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>{jobTitle ? 'Submit Application' : 'Send inquiry'}</span>
                  <ArrowUpRight size={17} />
                </>
              )}
            </button>
            <span>
              {jobTitle
                ? 'Your submission is forwarded directly to our Talent Acquisition squad.'
                : 'Your enquiry is sent directly to the Global Partners team.'}
            </span>
          </div>

          {notice && (
            <p
              className={`form-notice ${
                noticeType === 'success'
                  ? 'form-success'
                  : noticeType === 'error'
                    ? 'form-error'
                    : noticeType === 'loading'
                      ? 'form-loading'
                      : ''
              }`}
              role={noticeType === 'error' ? 'alert' : 'status'}
              aria-live="polite"
            >
              {noticeType === 'success' && <CheckCircle2 size={17} />}
              {noticeType === 'error' && <AlertCircle size={17} />}
              {noticeType === 'loading' && <Loader2 size={17} className="form-spinner" />}
              <span>{notice}</span>
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
