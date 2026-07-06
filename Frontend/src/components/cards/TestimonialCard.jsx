import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa'
import { cn } from '../../utils/cn'

export default function TestimonialCard({ name, country, rating, review, avatar, active }) {
  return (
    <motion.article
      layout
      className={cn(
        'rounded-2xl border border-border bg-card p-8 lg:p-10 transition-all duration-500',
        'hover:shadow-card-hover hover:border-accent/15',
        active ? 'opacity-100' : 'opacity-50',
      )}
      aria-hidden={!active}
    >
      <div className="flex gap-0.5 mb-6" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: rating }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, type: 'spring', stiffness: 400, damping: 15 }}
          >
            <FaStar className="w-3.5 h-3.5 text-accent/40" aria-hidden />
          </motion.span>
        ))}
      </div>
      <blockquote className="text-lg text-primary leading-relaxed mb-8 font-normal">
        &ldquo;{review}&rdquo;
      </blockquote>
      <div className="flex items-center gap-3">
        <motion.div
          whileHover={{ scale: 1.08 }}
          className="w-10 h-10 rounded-full border border-border text-primary font-medium flex items-center justify-center text-xs bg-section-alt"
          aria-hidden
        >
          {avatar}
        </motion.div>
        <div>
          <p className="font-medium text-primary text-sm">{name}</p>
          <p className="text-xs text-text-secondary">{country}</p>
        </div>
      </div>
    </motion.article>
  )
}
