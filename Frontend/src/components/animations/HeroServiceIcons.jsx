import { motion } from 'framer-motion'
import { SERVICES } from '../../data/services'
import { cn } from '../../utils/cn'
import { SPRING } from './motionPresets'

const LAYOUT = [
  { top: '11%', left: '5%', size: 'lg', delay: 0, duration: 10 },
  { top: '16%', right: '6%', size: 'md', delay: 0.5, duration: 11 },
  { top: '34%', left: '3%', size: 'md', delay: 0.8, duration: 9 },
  { top: '28%', right: '4%', size: 'lg', delay: 1.2, duration: 12 },
  { top: '58%', left: '7%', size: 'sm', delay: 0.3, duration: 10 },
  { top: '52%', right: '8%', size: 'md', delay: 1.6, duration: 11 },
  { top: '74%', left: '4%', size: 'md', delay: 0.9, duration: 9 },
  { top: '70%', right: '5%', size: 'sm', delay: 1.4, duration: 10 },
  { top: '44%', left: '10%', size: 'sm', delay: 2, duration: 12, hideBelowLg: true },
]

const SIZE_MAP = {
  sm: { box: 'w-12 h-12', icon: 'w-5 h-5' },
  md: { box: 'w-16 h-16', icon: 'w-7 h-7' },
  lg: { box: 'w-20 h-20', icon: 'w-9 h-9' },
}

export default function HeroServiceIcons() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {SERVICES.map((service, i) => {
        const layout = LAYOUT[i]
        const Icon = service.icon
        const sizes = SIZE_MAP[layout.size]

        return (
          <motion.div
            key={service.id}
            className={cn(
              'absolute hero-service-icon flex items-center justify-center rounded-2xl cursor-default',
              sizes.box,
              layout.hideBelowLg && 'hidden lg:flex',
              i >= 4 && 'hidden md:flex',
            )}
            style={{
              top: layout.top,
              left: layout.left,
              right: layout.right,
            }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -14, 0, 10, 0],
              x: [0, 8, -5, 6, 0],
              rotate: [0, 3, -2, 2, 0],
            }}
            whileHover={{
              scale: 1.15,
              y: -4,
              boxShadow: '0 16px 40px rgba(37, 99, 235, 0.2)',
              borderColor: 'rgba(37, 99, 235, 0.25)',
              transition: SPRING,
            }}
            transition={{
              opacity: { duration: 0.8, delay: layout.delay },
              scale: { duration: 0.8, delay: layout.delay },
              y: { duration: layout.duration, repeat: Infinity, ease: 'easeInOut', delay: layout.delay },
              x: { duration: layout.duration + 1.5, repeat: Infinity, ease: 'easeInOut', delay: layout.delay },
              rotate: { duration: layout.duration + 2, repeat: Infinity, ease: 'easeInOut', delay: layout.delay },
            }}
          >
            <motion.span
              className="flex items-center justify-center"
              whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.5 } }}
            >
              <Icon className={cn(sizes.icon, 'text-accent transition-colors duration-300')} />
            </motion.span>
          </motion.div>
        )
      })}
    </div>
  )
}
