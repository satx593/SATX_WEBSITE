import { Link } from 'react-router-dom'
import {
  Mail,
  Phone,
  MessageCircle,
  ArrowUp,
  ChevronRight,
} from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { InstagramIcon } from './BrandIcons'
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Contact Us', to: '/contact' },
]

const FOOTER_COURSES = [
  { label: 'Python Programming', to: '/courses?category=Programming' },
  { label: 'Java Programming', to: '/courses?category=Programming' },
  { label: 'Full Stack Development', to: '/courses?category=Full+Stack+Development' },
  { label: 'AWS & Cloud Computing', to: '/courses?category=Cloud+%26+DevOps' },
  { label: 'Data Science & AI', to: '/courses?category=Data+Science+%26+AI' },
  { label: 'Networking', to: '/courses?category=Networking' },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden border-t border-[#0066FF]/40 bg-[#040B18]/85 backdrop-blur-md text-white">
      {/* Subtle SATX blue & cyan ambient gradient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-[#0066FF]/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-[#00D4FF]/15 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" aria-label="SATX Academy Home" className="inline-block">
              <BrandLogo imgClassName="h-14 w-auto object-contain" />
            </Link>
            <p className="text-sm leading-relaxed text-[#A3B8D7]">
              {SITE_CONFIG.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/60 bg-[#0A162B] px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
              <span className="font-mono text-xs font-medium tracking-wider text-[#00D4FF]">
                {SITE_CONFIG.slogan}
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#A3B8D7] transition-colors hover:text-[#00D4FF]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#0066FF] transition-transform group-hover:translate-x-0.5 group-hover:text-[#00D4FF]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Courses */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Our Courses
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_COURSES.map((course) => (
                <li key={course.label}>
                  <Link
                    to={course.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#A3B8D7] transition-colors hover:text-[#00D4FF]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#0066FF] transition-transform group-hover:translate-x-0.5 group-hover:text-[#00D4FF]" />
                    <span>{course.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#A3B8D7]">
              <li>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-[#00D4FF] break-all"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contactNumberTel}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#00D4FF]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                  <span>Contact Number: {SITE_CONFIG.contactNumberDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/91${SITE_CONFIG.whatsappNumberDisplay}?text=${encodeURIComponent(
                    'Hi SATX Academy, I would like to know more about your courses.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#00D4FF]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                  <span>WhatsApp: {SITE_CONFIG.whatsappNumberDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#00D4FF]"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                  <span>Instagram: {SITE_CONFIG.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-9 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 md:flex-row">
          <p className="text-center text-xs sm:text-sm text-[#A3B8D7] md:text-left">
            {SITE_CONFIG.copyright}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SATX Academy on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0066FF]/50 bg-[#0A162B] text-[#A3B8D7] transition-all hover:border-[#00D4FF] hover:text-[#00D4FF] hover:-translate-y-0.5"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={getWhatsAppUrl('Hi SATX Academy, I would like to connect with your team.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SATX Academy on WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0066FF]/50 bg-[#0A162B] text-[#A3B8D7] transition-all hover:border-[#00D4FF] hover:text-[#00D4FF] hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.emailHref}
              aria-label="Email SATX Academy"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0066FF]/50 bg-[#0A162B] text-[#A3B8D7] transition-all hover:border-[#00D4FF] hover:text-[#00D4FF] hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.contactNumberTel}
              aria-label="Call SATX Academy"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0066FF]/50 bg-[#0A162B] text-[#A3B8D7] transition-all hover:border-[#00D4FF] hover:text-[#00D4FF] hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to Top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-[#0066FF]/60 bg-[#0A162B] px-3 py-2 text-xs font-semibold text-white transition-all hover:border-[#00D4FF] hover:text-[#00D4FF]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
