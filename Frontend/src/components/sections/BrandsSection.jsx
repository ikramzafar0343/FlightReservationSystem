import Container from '../ui/Container'
import PartnerLogo from '../cards/PartnerLogo'
import { PARTNERS } from '../../data/brands'

export default function BrandsSection() {
  const track = [...PARTNERS, ...PARTNERS]

  return (
    <section className="py-16 border-y border-border bg-section overflow-hidden" aria-label="Trusted partners">
      <Container className="mb-10">
        <p className="text-center text-xs font-medium text-text-muted uppercase tracking-[0.2em]">
          Trusted partners
        </p>
      </Container>

      <div className="partner-marquee overflow-hidden">
        <div className="partner-marquee-track flex w-max items-start gap-14 px-8">
          {track.map((partner, i) => (
            <PartnerLogo key={`${partner.id}-${i}`} {...partner} />
          ))}
        </div>
      </div>
    </section>
  )
}
