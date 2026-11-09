import { techLogos } from '../data/techLogosData'

/**
 * Technology Expertise Logo Marquee Section
 * Features a seamless infinite horizontal marquee of enterprise partner logos.
 */
export function TechStackSection() {
  return (
    <section className="tech-stack-section" aria-labelledby="tech-stack-heading">
      <div className="wrap">
        <div className="tech-stack-heading">
          <p className="eyebrow"><span />Platforms &amp; technology</p>
          <h2 id="tech-stack-heading">Technology we work with</h2>
          <p className="tech-stack-subheading">
            Enterprise platforms, cloud ecosystems, and integration architectures delivered across our client engagements.
          </p>
        </div>
      </div>

      <div className="tech-marquee-wrapper" aria-label="Enterprise platform logos">
        <div className="tech-marquee-fade tech-marquee-fade-left" aria-hidden="true" />

        <div className="tech-marquee-track">
          {/* Primary loop of 10 enterprise logos */}
          <div className="tech-marquee-group">
            {techLogos.map((item) => (
              <div
                className="tech-marquee-card"
                key={`primary-${item.id}`}
                title={`${item.name} — ${item.category}`}
              >
                <div className="tech-marquee-svg-wrap">
                  <item.Logo className="tech-marquee-svg" aria-label={item.name} />
                </div>
              </div>
            ))}
          </div>

          {/* Duplicated loop for seamless infinite animation */}
          <div className="tech-marquee-group" aria-hidden="true">
            {techLogos.map((item) => (
              <div
                className="tech-marquee-card"
                key={`duplicate-${item.id}`}
                title={`${item.name} — ${item.category}`}
                tabIndex={-1}
              >
                <div className="tech-marquee-svg-wrap">
                  <item.Logo className="tech-marquee-svg" aria-label={item.name} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tech-marquee-fade tech-marquee-fade-right" aria-hidden="true" />
      </div>
    </section>
  )
}
