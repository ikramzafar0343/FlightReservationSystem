import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Timeline from '../ui/Timeline'
import { STEPS } from '../../data/services'

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-section border-t border-border" aria-labelledby="how-heading">
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="How it works"
          description="Five simple steps from inquiry to takeoff."
        />
        <Timeline steps={STEPS} />
      </Container>
    </section>
  )
}
