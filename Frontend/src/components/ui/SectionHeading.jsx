import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { FadeIn } from '../animations/FadeIn'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
  dark = false,
}) {
  const alignClass = {
    center: 'text-center mx-auto',
    left: 'text-left',
  }[align]

  return (
    <FadeIn className={cn('mb-14 lg:mb-20 max-w-2xl', alignClass, className)}>
      {eyebrow && (
        <span
          className={cn(
            'inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] mb-5',
            align === 'center' && 'justify-center',
            dark ? 'text-white/50' : 'text-text-muted',
          )}
        >
          <motion.span
            className={cn('h-px w-8', dark ? 'bg-white/30' : 'bg-accent/40')}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: align === 'center' ? 1 : 0 }}
          />
          {eyebrow}
          <motion.span
            className={cn('h-px w-8', dark ? 'bg-white/30' : 'bg-accent/40')}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: align === 'center' ? 0 : 1 }}
          />
        </span>
      )}
      <h2 className={cn('mb-5 font-semibold text-accent', dark && 'text-white')}>{title}</h2>
      {description && (
        <p className={cn('text-base leading-relaxed', dark ? 'text-white/60' : 'text-text-secondary')}>
          {description}
        </p>
      )}
    </FadeIn>
  )
}
