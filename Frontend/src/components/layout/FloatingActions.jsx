import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { PHONE_HREF, WHATSAPP_HREF } from '../../constants/contact'
import { SPRING } from '../animations/motionPresets'

export default function FloatingActions() {
  return (
    <>
      <motion.a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 300, damping: 20 }}
        whileHover={{ scale: 1.1, y: -4 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 hidden lg:flex items-center justify-center w-14 h-14 rounded-full bg-success text-white shadow-lg shadow-success/30"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-success animate-ping-soft opacity-30" aria-hidden />
        <FaWhatsapp className="w-6 h-6 relative z-10" aria-hidden />
      </motion.a>

      <motion.div
        initial={{ y: 80 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28, delay: 0.5 }}
        className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/90 backdrop-blur-md border-t border-border p-4"
      >
        <motion.a
          href={PHONE_HREF}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={SPRING}
          className="flex items-center justify-center w-full py-3.5 rounded-full bg-accent text-white font-medium text-sm hover:bg-accent-hover transition-colors shadow-md shadow-accent/20"
        >
          Book a free consultation
        </motion.a>
      </motion.div>
    </>
  )
}
