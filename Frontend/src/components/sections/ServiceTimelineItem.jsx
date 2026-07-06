import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'
import { cn } from '../../utils/cn'
import { PHONE_HREF } from '../../constants/contact'
import { SPRING, EASE } from '../animations/motionPresets'

export default function ServiceTimelineItem({
  index,
  title,
  tagline,
  description,
  features,
  icon: Icon,
  image,
  reversed = false,
}) {
  const number = String(index + 1).padStart(2, '0')

  const identifier = (
    <motion.div
      initial={{ opacity: 0, x: reversed ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: EASE }}
      className={cn(
        'flex flex-col gap-4 group/id',
        reversed ? 'lg:items-start lg:text-left' : 'lg:items-end lg:text-right',
      )}
    >
      <motion.span
        className="text-5xl lg:text-6xl font-semibold text-secondary tracking-tight leading-none"
        whileHover={{ scale: 1.05, color: '#7dd3fc' }}
        transition={SPRING}
      >
        {number}
      </motion.span>

      <div
        className={cn(
          'flex items-center gap-3',
          reversed ? 'lg:justify-start' : 'lg:justify-end lg:flex-row-reverse',
        )}
      >
        <motion.span whileHover={{ rotate: 12, scale: 1.15 }} transition={SPRING}>
          <Icon className="w-7 h-7 text-secondary shrink-0" aria-hidden />
        </motion.span>
        <h3 className="text-2xl lg:text-3xl font-semibold text-white leading-tight transition-colors duration-300 group-hover/id:text-secondary">
          {title}
        </h3>
      </div>

      <p className="text-sm text-white/55 leading-relaxed max-w-xs">{tagline}</p>
    </motion.div>
  )

  const details = (
    <motion.div
      initial={{ opacity: 0, x: reversed ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
      className="flex flex-col gap-6"
    >
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary mb-3">
          What you get
        </p>
        <p className="text-sm text-white/55 leading-relaxed max-w-lg">{description}</p>
      </div>

      <ul className="space-y-3">
        {features.map((feature, fi) => (
          <motion.li
            key={feature}
            initial={{ opacity: 0, x: reversed ? -12 : 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + fi * 0.06, duration: 0.4, ease: EASE }}
            whileHover={{ x: reversed ? 4 : -4 }}
            className={cn(
              'flex items-center gap-3 text-sm text-white/70 transition-colors duration-300 hover:text-white',
              reversed ? 'flex-row' : 'lg:flex-row-reverse lg:text-right',
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0 transition-transform duration-300 group-hover:scale-125" aria-hidden />
            {feature}
          </motion.li>
        ))}
      </ul>

      <div className={cn('flex flex-wrap items-center gap-4', reversed ? '' : 'lg:justify-end')}>
        <motion.a
          href={PHONE_HREF}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={SPRING}
          className="inline-flex items-center gap-2 rounded-full bg-accent text-white px-5 py-2.5 text-sm font-medium hover:bg-accent-hover transition-colors shadow-sm shadow-accent/20 hover:shadow-lg hover:shadow-accent/30 group/cta"
        >
          Get started
          <HiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-1" aria-hidden />
        </motion.a>
        <motion.a
          href={PHONE_HREF}
          whileHover={{ x: 2 }}
          className="text-sm text-white/60 hover:text-secondary transition-colors duration-300"
        >
          View details
        </motion.a>
      </div>

      <motion.div
        className="relative overflow-hidden rounded-2xl mt-2 border border-white/10 group/img"
        whileHover={{ scale: 1.02 }}
        transition={SPRING}
      >
        <motion.img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full aspect-[16/10] object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.7, ease: EASE }}
        />
        <div className="absolute inset-0 bg-accent/0 group-hover/img:bg-accent/10 transition-colors duration-500" />
      </motion.div>
    </motion.div>
  )

  return (
    <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 py-16 lg:py-20">
      <motion.div
        className="hidden lg:flex absolute left-1/2 top-24 -translate-x-1/2 flex-col items-center"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }}
        aria-hidden
      >
        <motion.span
          className="w-2.5 h-2.5 rounded-full bg-secondary ring-4 ring-primary"
          animate={{ boxShadow: ['0 0 0 0 rgba(56,189,248,0.4)', '0 0 0 8px rgba(56,189,248,0)', '0 0 0 0 rgba(56,189,248,0)'] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
      </motion.div>

      {reversed ? (
        <>
          <div className="lg:order-2">{identifier}</div>
          <div className="lg:order-1">{details}</div>
        </>
      ) : (
        <>
          <div>{identifier}</div>
          <div>{details}</div>
        </>
      )}
    </div>
  )
}
