import { useState } from 'react'
import { Quote, Star, Building2, CheckCircle2, Sparkles, UserCheck } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

type Category = 'all' | 'clients' | 'consultants'

interface Testimonial {
  id: string
  category: 'clients' | 'consultants'
  name: string
  role: string
  organization: string
  tag: string
  quote: string
  avatarInitials: string
  accentColor: string
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    category: 'clients',
    name: 'David Reynolds',
    role: 'VP of Technology & Cloud Infrastructure',
    organization: 'FinTech Enterprises',
    tag: 'Cloud & DevOps Modernization',
    quote: 'Global Partners stepped in when we were facing a critical deadline on our cloud migration. Their senior architects integrated seamlessly with our internal DevOps squad, delivering deep AWS expertise and reducing our deployment cycle by 40%. They truly act as an extension of our team.',
    avatarInitials: 'DR',
    accentColor: '#315cf5',
  },
  {
    id: '2',
    category: 'clients',
    name: 'Elena Vance',
    role: 'Director of Enterprise Applications',
    organization: 'Global Supply Logistics',
    tag: 'SAP & Boomi Integration',
    quote: 'Finding professionals with specialized SAP and Boomi integration experience used to take us months. Global Partners matched us with two vetted specialists within days. Their understanding of enterprise platforms and speed-to-market is exceptional.',
    avatarInitials: 'EV',
    accentColor: '#0ea5e9',
  },
  {
    id: '3',
    category: 'consultants',
    name: 'Smriti R.',
    role: 'Senior HR & Workforce Partner',
    organization: 'Global Partners Talent Network',
    tag: 'People Development & Culture',
    quote: 'Global Partners places genuine importance on its people and collaborative culture. The company actively focuses on wellbeing, ongoing skills acquisition, and authentic talent development. It provides an encouraging, positive environment where results speak for themselves.',
    avatarInitials: 'SR',
    accentColor: '#8b5cf6',
  },
  {
    id: '4',
    category: 'consultants',
    name: 'Hemant N.',
    role: 'Enterprise Program Manager',
    organization: 'Global Partners Delivery Team',
    tag: 'Quality & Agile Execution',
    quote: 'The organization values hard work, integrity, and exceptional delivery standards. You are paired with supportive enterprise clients where you can solve real-world problems and continuously sharpen your domain skills in a highly collaborative atmosphere.',
    avatarInitials: 'HN',
    accentColor: '#10b981',
  },
  {
    id: '5',
    category: 'consultants',
    name: 'Subodh K.',
    role: 'Senior UKG & Workforce Analyst',
    organization: 'Platform Consulting Practice',
    tag: 'Workforce Platforms & Ethics',
    quote: 'In order to stay competitive in today’s market and deliver outstanding outcomes to clients, an organization must invest in people’s growth. Global Partners upholds high ethical standards and treats every team member as part of a united family.',
    avatarInitials: 'SK',
    accentColor: '#f59e0b',
  },
  {
    id: '6',
    category: 'clients',
    name: 'Marcus Thorne',
    role: 'Head of People Operations & Systems',
    organization: 'Apex Health Systems',
    tag: 'Digital Workforce & UKG Support',
    quote: 'Their holistic perspective—bringing technology systems and workforce readiness together—prevented costly misalignment on our remote workforce platform rollout. Global Partners delivered both strategic guidance and the hands-on talent to see it through.',
    avatarInitials: 'MT',
    accentColor: '#ec4899',
  },
]

export function TestimonialsSection() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')

  const filteredTestimonials = activeCategory === 'all'
    ? testimonials
    : testimonials.filter(t => t.category === activeCategory)

  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="wrap">
        <div className="testimonials-header">
          <SectionHeading
            eyebrow="Client & Partner Voices"
            title="Trusted for technology delivery and talent excellence"
            copy="Hear from the leaders and specialists who partner with Global Partners to modernize business platforms, bridge critical talent gaps, and empower their teams."
          />

          <div className="testimonials-filters" role="tablist" aria-label="Filter testimonials">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`testimonial-filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              <Sparkles size={14} />
              All Voices ({testimonials.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'clients'}
              className={`testimonial-filter-btn ${activeCategory === 'clients' ? 'active' : ''}`}
              onClick={() => setActiveCategory('clients')}
            >
              <Building2 size={14} />
              Client Partnerships
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'consultants'}
              className={`testimonial-filter-btn ${activeCategory === 'consultants' ? 'active' : ''}`}
              onClick={() => setActiveCategory('consultants')}
            >
              <UserCheck size={14} />
              Consultants &amp; Talent
            </button>
          </div>
        </div>

        {/* Highlight trust metrics */}
        <div className="trust-metrics-strip" aria-label="Trust highlights">
          <div className="trust-metric">
            <strong>98%</strong>
            <span>Client retention &amp; satisfaction</span>
          </div>
          <div className="trust-metric">
            <strong>7 Days</strong>
            <span>Average niche talent placement</span>
          </div>
          <div className="trust-metric">
            <strong>100+</strong>
            <span>Enterprise systems supported</span>
          </div>
          <div className="trust-metric">
            <strong>Delaware, USA</strong>
            <span>Global reach with local accountability</span>
          </div>
        </div>

        <div className="testimonials-grid">
          {filteredTestimonials.map((item) => (
            <article className="testimonial-card" key={item.id}>
              <div className="testimonial-card-top">
                <span className="testimonial-tag">{item.tag}</span>
                <div className="testimonial-rating" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="star-filled" fill="currentColor" />
                  ))}
                </div>
              </div>

              <div className="testimonial-quote-wrap">
                <Quote size={28} className="quote-icon" aria-hidden="true" />
                <p className="testimonial-text">“{item.quote}”</p>
              </div>

              <div className="testimonial-author">
                <div
                  className="author-avatar"
                  style={{ backgroundColor: item.accentColor }}
                  aria-hidden="true"
                >
                  {item.avatarInitials}
                </div>
                <div className="author-details">
                  <div className="author-name-row">
                    <strong>{item.name}</strong>
                    <CheckCircle2 size={14} className="verified-icon" aria-label="Verified partner" />
                  </div>
                  <span className="author-role">{item.role}</span>
                  <span className="author-org">{item.organization}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
