import { PageIntro } from '../components/PageIntro'
import { WhyUsSection } from '../sections/WhyUsSection'
import { PartnershipSection } from '../sections/PartnershipSection'
import { ApproachSection } from '../sections/ApproachSection'

export function WhyUsPage() {
  return <><PageIntro eyebrow="Why Global Partners" title="A practical, people-centered way to move forward" copy="Technology decisions and workforce needs are connected. We bring them into one clear conversation, grounded in your context and priorities."/><WhyUsSection/><PartnershipSection/><ApproachSection/></>
}
