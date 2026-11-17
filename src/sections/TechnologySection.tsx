import { useState, useEffect, useRef, useCallback } from 'react'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Layers,
  Users,
  Workflow,
} from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { useScrollReveal } from '../components/animations'

const capabilities = [
  {
    number: '01',
    title: 'Cloud & Infrastructure',
    icon: Cloud,
    description:
      'Scalable cloud architectures, hybrid operating environments, and high-availability operations engineered for enterprise resilience and security.',
    tags: [
      'AWS & Azure',
      'Hybrid Cloud',
      'IT Operations',
      'Infrastructure Architecture',
      'Zero Trust Security',
    ],
  },
  {
    number: '02',
    title: 'Enterprise Applications',
    icon: Layers,
    description:
      'End-to-end implementation, configuration, and modernization across mission-critical ERP, CRM, and business application ecosystems.',
    tags: [
      'SAP & Workday',
      'Oracle Ecosystems',
      'Salesforce CRM',
      'Core Business Systems',
      'Implementation Support',
    ],
  },
  {
    number: '03',
    title: 'People & Workforce',
    icon: Users,
    description:
      'Connecting specialized digital talent with modern human capital and workforce management platforms that keep enterprise teams productive.',
    tags: [
      'UKG & Kronos',
      'ADP & HCM Systems',
      'Contract & Squad Staffing',
      'Digital Workplace',
      'Talent Enablement',
    ],
  },
  {
    number: '04',
    title: 'Integration & Operations',
    icon: Workflow,
    description:
      'Unifying distributed workflows, enterprise middleware APIs, and automated DevOps pipelines for uninterrupted operational velocity.',
    tags: [
      'Boomi & MuleSoft',
      'API Middleware',
      'DevOps CI/CD',
      'Automated Workflows',
      'Continuous Governance',
    ],
  },
]

export function TechnologySection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>()
  const [isDesktop, setIsDesktop] = useState<boolean>(true)
  const [currentSlide, setCurrentSlide] = useState<number>(0)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)
  const [touchDeltaX, setTouchDeltaX] = useState<number>(0)
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const carouselTrackRef = useRef<HTMLDivElement | null>(null)

  // Track responsive screen size for 2 cards vs 1 card per slide
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(min-width: 1024px)')
    const updateSize = () => setIsDesktop(mq.matches)
    updateSize()
    mq.addEventListener('change', updateSize)
    return () => mq.removeEventListener('change', updateSize)
  }, [])

  // Desktop: 2 slides of 2 cards each. Mobile/Tablet: 4 slides of 1 card each.
  const cardsPerSlide = isDesktop ? 2 : 1
  const totalSlides = Math.ceil(capabilities.length / cardsPerSlide)

  // Ensure currentSlide is within bounds when switching viewports
  useEffect(() => {
    if (currentSlide >= totalSlides) {
      setCurrentSlide(totalSlides - 1)
    }
  }, [totalSlides, currentSlide])

  // Group capabilities into slides
  const slides = []
  for (let i = 0; i < capabilities.length; i += cardsPerSlide) {
    slides.push(capabilities.slice(i, i + cardsPerSlide))
  }

  const prevSlide = useCallback(() => {
    setCurrentSlide((curr) => Math.max(0, curr - 1))
  }, [])

  const nextSlide = useCallback(() => {
    setCurrentSlide((curr) => Math.min(totalSlides - 1, curr + 1))
  }, [totalSlides])

  // Touch and pointer swipe handlers
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    setTouchStartX(clientX)
    setTouchDeltaX(0)
    setIsDragging(true)
  }

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (touchStartX === null || !isDragging) return
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    setTouchDeltaX(clientX - touchStartX)
  }

  const handleTouchEnd = () => {
    if (touchStartX === null || !isDragging) return
    const threshold = 45 // min px to trigger slide
    if (touchDeltaX < -threshold && currentSlide < totalSlides - 1) {
      nextSlide()
    } else if (touchDeltaX > threshold && currentSlide > 0) {
      prevSlide()
    }
    setTouchStartX(null)
    setTouchDeltaX(0)
    setIsDragging(false)
  }

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      prevSlide()
    } else if (e.key === 'ArrowRight') {
      nextSlide()
    }
  }

  return (
    <section className="section technology-section" id="technology" ref={ref}>
      <div className="wrap technology-layout">
        {/* Left Column (Stationary) */}
        <div className={`technology-copy reveal-on-scroll ${isVisible ? 'in-view' : ''}`}>
          <SectionHeading
            eyebrow="Technology expertise"
            title="The right expertise for connected work"
            copy="Our focus spans the platforms, architectures, and operating environments that help modern enterprise teams run, adapt, and grow with confidence."
          />
          <div className="technology-cta-wrapper">
            <a href="/contact/" className="technology-talk-btn">
              <span>Talk through your needs</span>
              <ArrowUpRight size={16} />
            </a>
            <span className="technology-cta-note">
              Advisory · Specialized Squads · Platform Modernization
            </span>
          </div>
        </div>

        {/* Right Column: Interactive Card Carousel */}
        <div
          className={`technology-carousel-column reveal-on-scroll ${isVisible ? 'in-view' : ''}`}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Technology Capability Carousel"
          role="region"
        >
          {/* Carousel Header Bar with Pagination & Arrows */}
          <div className="tech-carousel-header">
            <div className="tech-carousel-indicators">
              <span className="tech-carousel-counter">
                <strong>0{currentSlide + 1}</strong>
                <span className="tech-counter-sep">/</span>
                <span>0{totalSlides}</span>
              </span>
              <div className="tech-carousel-pills" role="tablist" aria-label="Slide Selection">
                {Array.from({ length: totalSlides }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === currentSlide}
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setCurrentSlide(idx)}
                    className={`tech-carousel-pill ${idx === currentSlide ? 'is-active' : ''}`}
                  />
                ))}
              </div>
            </div>

            <div className="tech-carousel-arrows">
              <button
                type="button"
                className="tech-nav-arrow"
                onClick={prevSlide}
                disabled={currentSlide === 0}
                aria-label="Previous capabilities slide"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="tech-nav-arrow"
                onClick={nextSlide}
                disabled={currentSlide === totalSlides - 1}
                aria-label="Next capabilities slide"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Carousel Viewport */}
          <div
            className={`tech-carousel-viewport ${isDragging ? 'is-dragging' : ''}`}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleTouchStart}
            onMouseMove={handleTouchMove}
            onMouseUp={handleTouchEnd}
            onMouseLeave={handleTouchEnd}
          >
            <div
              ref={carouselTrackRef}
              className="tech-carousel-track"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {slides.map((slideCards, slideIdx) => (
                <div key={slideIdx} className="tech-carousel-slide">
                  <div
                    className={`tech-slide-grid ${cardsPerSlide === 2 ? 'two-cards' : 'one-card'}`}
                  >
                    {slideCards.map(({ number, title, icon: Icon, description, tags }) => (
                      <article key={title} className="expertise-card">
                        <div className="expertise-card-header">
                          <div className="expertise-icon-box">
                            <Icon size={22} />
                          </div>
                          <span className="expertise-index">{number}</span>
                        </div>

                        <h3 className="expertise-title">{title}</h3>
                        <p className="expertise-desc">{description}</p>

                        <div className="expertise-tags">
                          {tags.map((tag) => (
                            <span key={tag} className="expertise-tag-pill">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="expertise-card-bottom">
                          <a href="/services/" className="expertise-learn-link">
                            <span>Explore platform capabilities</span>
                            <ArrowUpRight size={14} className="expertise-arrow" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
