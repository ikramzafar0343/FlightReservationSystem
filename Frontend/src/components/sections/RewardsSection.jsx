import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGift, FaPhone } from 'react-icons/fa'
import Container from '../ui/Container'
import Button from '../buttons/Button'
import Modal from '../ui/Modal'
import { FadeIn } from '../animations/FadeIn'
import { SPRING } from '../animations/motionPresets'
import { PHONE_HREF } from '../../constants/contact'

function RewardsSection() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <section id="rewards" className="py-24 lg:py-32 bg-section-alt border-y border-border" aria-labelledby="rewards-heading">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <span className="inline-block text-xs font-medium uppercase tracking-[0.2em] text-text-muted mb-5">
                Reward redemption
              </span>
              <h2 id="rewards-heading" className="mb-5 font-semibold text-accent">
                Turn your points into premium travel
              </h2>
              <p className="text-text-secondary leading-relaxed mb-8 max-w-md">
                Sitting on unused miles or credit card points? Our specialists maximize
                their value and book your dream trip.
              </p>
              <Button variant="primary" size="lg" icon={FaGift} onClick={() => setModalOpen(true)}>
                Redeem points
              </Button>
            </FadeIn>

            <FadeIn direction="left">
              <motion.div
                whileHover={{ scale: 1.02, rotate: 0.5 }}
                transition={SPRING}
                className="relative overflow-hidden rounded-2xl group"
              >
                <motion.img
                  src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800&q=80"
                  alt="Luxury airplane cabin interior"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            </FadeIn>
          </div>
        </Container>
      </section>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Need help redeeming your travel points?"
      >
        <p className="text-text-secondary mb-6 leading-relaxed text-sm">
          Speak with our travel specialist today. We&apos;ll review your points balance
          and find the best redemption options.
        </p>
        <div className="flex flex-col gap-3">
          <Button href={PHONE_HREF} variant="primary" size="lg" icon={FaPhone} className="w-full">
            Call now
          </Button>
          <Button
            href={PHONE_HREF}
            variant="secondary"
            size="lg"
            className="w-full"
            onClick={() => setModalOpen(false)}
          >
            Request callback
          </Button>
        </div>
      </Modal>
    </>
  )
}

export default RewardsSection
