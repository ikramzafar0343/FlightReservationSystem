import { motion } from 'framer-motion'
import { HiPlay } from 'react-icons/hi'
import Container from '../ui/Container'
import Button from '../buttons/Button'
import HeroServiceIcons from '../animations/HeroServiceIcons'
import { FadeIn } from '../animations/FadeIn'
import { EASE } from '../animations/motionPresets'
import { PHONE_HREF } from '../../constants/contact'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center hero-glow overflow-hidden" aria-label="Hero">
      <HeroServiceIcons />

      <Container className="relative z-10 pt-36 pb-28 lg:pt-44 lg:pb-36">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn delay={0.1}>
            <h1 className="mb-7 font-normal tracking-[-0.045em] leading-[1.05] text-[clamp(2.75rem,6.5vw,4.75rem)]">
              <motion.span
                className="text-primary inline-block"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
              >
                Book Flights Smarter.
              </motion.span>
              <br />
              <motion.span
                className="bg-gradient-to-r from-accent via-accent to-secondary bg-clip-text text-transparent inline-block"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
              >
                Travel Better.
              </motion.span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-lg text-text-secondary leading-relaxed mb-10 max-w-xl mx-auto font-normal">
              Expert travel agents, exclusive fares, and seamless reward redemptions —
              so every journey feels effortless from the first call.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
            >
              <Button href={PHONE_HREF} variant="primary" size="lg">
                Book a free consultation
              </Button>
              <Button href="#services" variant="secondary" size="lg" icon={HiPlay}>
                Explore our services
              </Button>
            </motion.div>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
