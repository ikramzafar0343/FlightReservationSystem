import { motion } from 'framer-motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { FadeIn, StaggerContainer, StaggerItem } from '../animations/FadeIn'
import { SPRING } from '../animations/motionPresets'
import { WHY_US, STATS } from '../../data/services'
import { useCounter } from '../../hooks/useCounter'

function StatCounter({ value, suffix, label }) {
  const { count, ref } = useCounter(value)
  return (
    <motion.div
      ref={ref}
      whileHover={{ scale: 1.05, y: -4 }}
      transition={SPRING}
      className="text-center group cursor-default"
    >
      <p className="text-3xl lg:text-4xl font-semibold text-accent mb-1 tracking-tight transition-colors duration-300 group-hover:text-accent-hover">
        {count.toLocaleString()}{suffix}
      </p>
      <p className="text-sm text-text-secondary transition-colors duration-300 group-hover:text-text">{label}</p>
    </motion.div>
  )
}

export default function WhyUsSection() {
  return (
    <section id="why-us" className="py-24 lg:py-32 bg-section-alt" aria-labelledby="why-us-heading">
      <Container>
        <SectionHeading
          eyebrow="Why Us"
          title="Travel with confidence"
          description="Human expertise meets thoughtful service at every stage of your journey."
        />

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {WHY_US.map((item) => (
            <StaggerItem key={item.id}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={SPRING}
                className="group rounded-2xl border border-border bg-card p-8 h-full hover:border-accent/25 hover:shadow-card-hover transition-all duration-300"
              >
                <motion.div
                  className="w-10 h-1 rounded-full bg-accent/20 mb-5 origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scaleX: 1.2, backgroundColor: 'rgba(37, 99, 235, 0.4)' }}
                />
                <h3 className="text-lg font-semibold mb-2 transition-colors duration-300 group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed transition-colors duration-300 group-hover:text-text">
                  {item.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn>
          <motion.div
            whileHover={{ boxShadow: '0 12px 40px rgba(15, 23, 42, 0.08)' }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-12 px-8 rounded-2xl border border-border bg-card transition-shadow duration-500"
          >
            {STATS.map((stat) => (
              <StatCounter key={stat.label} {...stat} />
            ))}
          </motion.div>
        </FadeIn>
      </Container>
    </section>
  )
}
