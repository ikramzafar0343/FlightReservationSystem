import { FaPhone } from 'react-icons/fa'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import CallbackForm from '../forms/CallbackForm'
import Button from '../buttons/Button'
import { FadeIn } from '../animations/FadeIn'
import { PHONE_NUMBER, PHONE_HREF } from '../../constants/contact'

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 lg:py-32 border-t border-border" aria-labelledby="contact-heading">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Ready to plan your trip?"
          description="Fill out the form or call us directly. A specialist will reach out within minutes."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          <FadeIn direction="right">
            <div className="rounded-2xl border border-border bg-card p-8 lg:p-10">
              <h3 className="text-xl font-semibold mb-2">Request a callback</h3>
              <p className="text-sm text-text-secondary mb-8">We&apos;ll call you back within 15 minutes.</p>
              <CallbackForm />
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="lg:pt-8">
              <p className="text-sm text-text-secondary mb-3">Prefer to talk?</p>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-3 text-2xl font-semibold text-primary hover:opacity-70 transition-opacity mb-4"
              >
                <FaPhone className="w-5 h-5" aria-hidden />
                {PHONE_NUMBER}
              </a>
              <p className="text-sm text-text-secondary mb-8">Available 24 hours a day, 7 days a week.</p>
              <Button href={PHONE_HREF} variant="primary" size="lg" className="w-full sm:w-auto">
                Book a free consultation
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
