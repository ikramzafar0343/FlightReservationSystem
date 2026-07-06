import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { cn } from '../../utils/cn'
import { NAV_LINKS } from '../../constants/navigation'
import { SITE_NAME, PHONE_HREF } from '../../constants/contact'
import { useScrollDirection } from '../../hooks/useScrollDirection'
import { EASE } from '../animations/motionPresets'
import Button from '../buttons/Button'
import Container from '../ui/Container'

function NavLink({ href, children, onClick }) {
  return (
    <a href={href} onClick={onClick} className="nav-link text-sm text-text-secondary">
      {children}
    </a>
  )
}

export default function Navbar() {
  const { isScrolled } = useScrollDirection()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
          isScrolled ? 'glass py-3 shadow-sm shadow-primary/5' : 'bg-transparent py-5',
        )}
      >
        <Container>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
            <motion.a
              href="#"
              aria-label={`${SITE_NAME} home`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <span className="font-semibold text-sm tracking-[0.12em] text-primary uppercase">
                {SITE_NAME}
              </span>
            </motion.a>

            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.4, ease: EASE }}
                >
                  <NavLink href={link.href}>{link.label}</NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="hidden lg:flex justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35, duration: 0.4, ease: EASE }}
              >
                <Button href={PHONE_HREF} variant="primary" size="md">
                  Book a consultation
                </Button>
              </motion.div>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              className="lg:hidden col-start-3 justify-self-end p-2 text-primary"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <HiX className="w-6 h-6" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <HiMenuAlt3 className="w-6 h-6" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </Container>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-x-0 top-[68px] z-30 glass lg:hidden overflow-hidden"
          >
            <Container className="py-6 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3, ease: EASE }}
                  onClick={() => setMobileOpen(false)}
                  className="text-base text-primary py-3 border-b border-border/60 last:border-0 hover:text-accent transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.3 }}
              >
                <Button
                  href={PHONE_HREF}
                  variant="primary"
                  className="w-full mt-4"
                  onClick={() => setMobileOpen(false)}
                >
                  Book a consultation
                </Button>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
