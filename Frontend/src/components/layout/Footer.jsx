import { motion } from 'framer-motion'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import Container from '../ui/Container'
import { FOOTER_LINKS } from '../../constants/navigation'
import { SITE_NAME, PHONE_NUMBER, PHONE_HREF, EMAIL } from '../../constants/contact'
import { FadeIn } from '../animations/FadeIn'
import { SPRING } from '../animations/motionPresets'

const SOCIAL = [
  { icon: FaFacebookF, href: '#', label: 'Facebook' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary text-white pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <FadeIn direction="up" className="lg:col-span-2">
            <motion.a
              href="#"
              whileHover={{ scale: 1.02 }}
              className="inline-block mb-5"
            >
              <span className="font-semibold text-sm tracking-[0.12em] uppercase text-white">
                {SITE_NAME}
              </span>
            </motion.a>
            <p className="text-sm text-white/60 leading-relaxed mb-6 max-w-sm">
              Your trusted travel partner for smarter bookings and unforgettable journeys.
            </p>
            <div className="flex gap-3">
              {SOCIAL.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.12, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  transition={SPRING}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-accent hover:bg-accent/20 transition-colors duration-300"
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden />
                </motion.a>
              ))}
            </div>
          </FadeIn>

          {Object.entries(FOOTER_LINKS).map(([key, links], colIndex) => (
            <FadeIn key={key} direction="up" delay={0.1 + colIndex * 0.05}>
              <h4 className="text-xs font-medium uppercase tracking-[0.15em] text-white/40 mb-5">
                {key}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link text-sm text-white/60">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/50">
            <p>&copy; {new Date().getFullYear()} {SITE_NAME}</p>
            <div className="flex gap-6">
              <a href={PHONE_HREF} className="footer-link">{PHONE_NUMBER}</a>
              <a href={`mailto:${EMAIL}`} className="footer-link">{EMAIL}</a>
            </div>
          </div>
        </FadeIn>
      </Container>
    </footer>
  )
}
