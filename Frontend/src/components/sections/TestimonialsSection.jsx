import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import TestimonialCard from '../cards/TestimonialCard'
import { TESTIMONIALS } from '../../data/testimonials'
import { EASE } from '../animations/motionPresets'

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % TESTIMONIALS.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-background" aria-labelledby="testimonials-heading">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by Travelers Worldwide"
          description="Real stories from customers who chose expert guidance over DIY booking."
        />

        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40, filter: 'blur(4px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: -40, filter: 'blur(4px)' }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <TestimonialCard {...TESTIMONIALS[active]} active />
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  )
}
