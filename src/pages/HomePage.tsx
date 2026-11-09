import { HeroSection } from '../sections/HeroSection'
import { TechStackSection } from '../sections/TechStackSection'
import { HighlightsSection } from '../sections/HighlightsSection'
import { MarketInsightSection } from '../sections/MarketInsightSection'
import { AboutPreviewSection } from '../sections/AboutPreviewSection'
import { ServicesPreviewSection } from '../sections/ServicesPreviewSection'
import { WhyUsPreviewSection } from '../sections/WhyUsPreviewSection'
import { PartnershipSection } from '../sections/PartnershipSection'
import { ApproachSection } from '../sections/ApproachSection'
import { TechnologySection } from '../sections/TechnologySection'
import { TestimonialsSection } from '../sections/TestimonialsSection'
import { CareersSection } from '../sections/CareersSection'
import { QuestionsSection } from '../sections/QuestionsSection'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <TechStackSection />
      <HighlightsSection />
      <MarketInsightSection />
      <AboutPreviewSection />
      <ServicesPreviewSection />
      <WhyUsPreviewSection />
      <PartnershipSection />
      <TechnologySection />
      <TestimonialsSection />
      <ApproachSection />
      <CareersSection />
      <QuestionsSection />
    </>
  )
}

