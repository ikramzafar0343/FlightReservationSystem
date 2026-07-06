import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import DestinationCard from '../cards/DestinationCard'
import { StaggerContainer, StaggerItem } from '../animations/FadeIn'
import { DESTINATIONS } from '../../data/destinations'

export default function DestinationsSection() {
  return (
    <section id="destinations" className="py-24 lg:py-32 bg-section" aria-labelledby="destinations-heading">
      <Container>
        <SectionHeading
          eyebrow="Popular Destinations"
          title="Where Will You Go Next?"
          description="Handpicked destinations with exclusive fares. Every booking includes expert support."
        />
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESTINATIONS.map((dest) => (
            <StaggerItem key={dest.id}>
              <DestinationCard {...dest} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  )
}
