import Container from '../ui/Container'
import ServiceTimelineItem from './ServiceTimelineItem'
import { SERVICES } from '../../data/services'
import { FadeIn } from '../animations/FadeIn'

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-primary py-24 lg:py-32"
      aria-labelledby="services-heading"
    >
      <Container>
        <FadeIn className="text-center mb-16 lg:mb-24 max-w-2xl mx-auto">
          <span className="inline-block text-xs font-medium uppercase tracking-[0.2em] text-secondary mb-4">
            Services
          </span>
          <h2 id="services-heading" className="text-white font-semibold mb-4">
            Our services
          </h2>
          <p className="text-white/55 text-base leading-relaxed">
            From booking flights to redeeming rewards — every service handled with
            expert care and personal attention.
          </p>
        </FadeIn>

        <div className="relative">
          <div
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-accent/25"
            aria-hidden
          />

          {SERVICES.map((service, index) => (
            <ServiceTimelineItem
              key={service.id}
              index={index}
              reversed={index % 2 === 1}
              {...service}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
