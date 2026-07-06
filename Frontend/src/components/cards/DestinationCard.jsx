import { motion } from 'framer-motion'
import Button from '../buttons/Button'
import { PHONE_HREF } from '../../constants/contact'
import { FaPhone } from 'react-icons/fa'
import { SPRING } from '../animations/motionPresets'

export default function DestinationCard({ name, country, price, image }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={SPRING}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-shadow duration-500 hover:shadow-card-hover hover:border-accent/20"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <motion.img
          src={image}
          alt={`${name}, ${country}`}
          loading="lazy"
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent transition-opacity duration-500 group-hover:from-primary/90" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
          <motion.p
            className="text-xs text-white/60 mb-1 uppercase tracking-wider"
            initial={false}
          >
            {country}
          </motion.p>
          <h3 className="text-xl font-semibold text-white mb-1 transition-colors duration-300 group-hover:text-secondary">
            {name}
          </h3>
          <p className="text-white/70 text-sm mb-4">
            From <span className="text-white font-medium">${price}</span>
          </p>
          <motion.div
            initial={{ opacity: 0.85 }}
            whileHover={{ opacity: 1 }}
            className="opacity-90 group-hover:opacity-100 transition-opacity duration-300"
          >
            <Button
              href={PHONE_HREF}
              variant="secondary"
              size="sm"
              icon={FaPhone}
              className="!border-white/30 !text-white hover:!bg-white hover:!text-primary"
            >
              Book now
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.article>
  )
}
