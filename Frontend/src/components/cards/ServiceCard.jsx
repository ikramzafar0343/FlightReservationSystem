import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function ServiceCard({ title, description, icon: Icon }) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group rounded-2xl border border-border bg-card p-8',
        'hover:border-primary/10 hover:shadow-card-hover transition-all duration-300',
      )}
    >
      <div className="mb-5 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-background text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
        <Icon className="w-5 h-5" aria-hidden />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
    </motion.article>
  )
}
