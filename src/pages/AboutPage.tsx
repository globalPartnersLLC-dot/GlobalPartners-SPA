import { AboutSection } from '../sections/AboutSection'
import { CareersSection } from '../sections/CareersSection'
import { PageIntro } from '../components/PageIntro'
import { TestimonialsSection } from '../sections/TestimonialsSection'
import { AboutStorySection } from '../sections/AboutStorySection'

export function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Global Partners"
        title="People and technology, working together"
        copy="We help organizations connect their technology priorities with the talent and capabilities that move work forward."
      />
      <AboutSection />
      <AboutStorySection />
      <TestimonialsSection />
      <CareersSection />
    </>
  )
}

