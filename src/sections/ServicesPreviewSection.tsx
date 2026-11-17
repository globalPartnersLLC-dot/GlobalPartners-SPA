import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { services } from '../data/services'
import { useScrollReveal } from '../components/animations'

export function ServicesPreviewSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>()

  return (
    <section className="section services-preview-section" id="services" ref={ref}>
      <div className="wrap">
        <div className={`services-preview-heading reveal-on-scroll ${isVisible ? 'in-view' : ''}`}>
          <SectionHeading
            eyebrow="How we can help"
            title="Support for the work ahead"
            copy="Explore services across technology, talent, workforce systems, and corporate learning."
          />
          <a className="services-heading-cta" href="/services/">
            <span>View all services</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="services-preview-grid">
          {services.map(({ number, title, description, tags, icon: Icon }, index) => (
            <a
              key={number}
              href="/services/"
              className={`services-preview-card reveal-on-scroll reveal-stagger-${index + 1} ${
                isVisible ? 'in-view' : ''
              }`}
            >
              <div className="services-card-header">
                <div className="services-icon-bubble">
                  <Icon size={22} />
                </div>
                <span className="services-preview-number">{number}</span>
              </div>

              <h3 className="services-card-title">{title}</h3>
              <p className="services-card-desc">{description}</p>

              {tags && tags.length > 0 && (
                <div className="services-card-tags">
                  {tags.map((tag) => (
                    <span key={tag} className="services-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="services-card-footer">
                <span className="services-card-action">Explore service</span>
                <span className="services-card-arrow">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
