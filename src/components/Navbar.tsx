import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { getWhatsAppUrl } from '../data/siteConfig'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Contact Us', to: '/contact' },
] as const

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'glass-navbar border-b border-[#0066FF]/40 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
          : 'bg-[#040B18]/75 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          aria-label="SATX Academy Home"
          className="flex items-center rounded-xl focus-visible:outline-2 focus-visible:outline-[#00D4FF]"
        >
          <BrandLogo imgClassName="h-11 sm:h-12 w-auto object-contain" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  isActive
                    ? 'text-[#00D4FF]'
                    : 'text-[#A3B8D7] hover:text-white hover:bg-[#0066FF]/10'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00D4FF] shadow-[0_0_12px_#00D4FF]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={getWhatsAppUrl(
              'Hi SATX Academy, I would like to enquire about upcoming IT training batches.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00D4FF] px-4 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 shadow-[0_0_24px_-6px_rgba(0,212,255,0.65)]"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="h-4 w-4 stroke-[2.4]" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center rounded-xl border border-[#0066FF]/50 bg-[#0A162B] p-2.5 text-white hover:border-[#00D4FF] hover:text-[#00D4FF] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-[#0066FF]/40 bg-[#040B18]/98 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  aria-label="SATX Academy Home"
                >
                  <BrandLogo imgClassName="h-10 w-auto object-contain" showAcademyText />
                </Link>
              </div>

              <div className="flex flex-col space-y-1.5">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#0066FF]/20 text-[#00D4FF] border border-[#00D4FF]/50'
                          : 'text-[#A3B8D7] hover:bg-[#0A162B] hover:text-white'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" />
                  </NavLink>
                ))}
              </div>

              <div className="pt-2 flex flex-col gap-2.5">
                <Link
                  to="/courses"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-xl border border-[#0066FF]/60 bg-[#0A162B] px-4 py-3 text-sm font-semibold text-white hover:border-[#00D4FF]"
                >
                  Explore Courses
                </Link>
                <a
                  href={getWhatsAppUrl(
                    'Hi SATX Academy, I am interested in learning more about your courses.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00D4FF] px-4 py-3 text-sm font-bold text-white"
                >
                  <span>Enquire on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
