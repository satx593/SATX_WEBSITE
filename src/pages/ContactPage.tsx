import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Headphones,
} from 'lucide-react'
import { SEOHead } from '../components/SEOHead'
import { PageTransition } from '../components/PageTransition'
import { ContactForm } from '../components/ContactForm'
import { InstagramIcon } from '../components/BrandIcons'
import { FAQSection } from '../components/FAQSection'
import { SITE_CONFIG } from '../data/siteConfig'

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const preselectedCourse = searchParams.get('course') ?? ''
  const whatsappOnlyHref = `https://wa.me/91${SITE_CONFIG.whatsappNumberDisplay}?text=${encodeURIComponent(
    'Hi SATX Academy, I would like to enquire about your courses.'
  )}`

  return (
    <PageTransition>
      <SEOHead
        title="Contact Us | SATX Academy — Admissions & Course Enquiries"
        description="Get in touch with SATX Academy via WhatsApp, phone, email, or Instagram for course details, training schedules, and career guidance."
      />

      {/* Compact Page Header */}
      <section className="relative overflow-hidden border-b border-white/5 bg-[#040B18]/60 pt-8 pb-7 sm:pt-10 sm:pb-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/3 h-64 w-64 rounded-full bg-[#0066FF]/35 blur-[110px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/70 bg-[#0A162B] px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
              <Headphones className="h-3.5 w-3.5" />
              <span>Contact SATX Academy</span>
            </span>
            <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              Let&apos;s Start Your IT Learning Journey
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#A3B8D7]">
              Have questions about our courses, training structure, or upcoming batches? Reach
              out directly via WhatsApp, phone, email, or send an enquiry below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Two-Column Contact Section */}
      <section className="bg-transparent pt-8 pb-12 sm:pt-10 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-5 space-y-5"
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Direct Contact Channels
                </h2>
                <p className="mt-1.5 text-sm text-[#A3B8D7]">
                  Connect directly with SATX Academy through your preferred channel.
                </p>
              </div>

              <div className="space-y-3.5">
                {/* Email */}
                <a
                  href={SITE_CONFIG.emailHref}
                  className="group flex items-start gap-4 rounded-2xl border border-[#0066FF]/50 bg-[#0A162B] p-4 sm:p-5 transition-all hover:border-[#00D4FF]/75"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0066FF]/25 text-[#00D4FF] transition-colors group-hover:bg-gradient-to-r group-hover:from-[#0066FF] group-hover:to-[#00D4FF] group-hover:text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A3B8D7]">
                      Email
                    </p>
                    <p className="mt-1 text-base font-semibold text-white break-all group-hover:text-[#00D4FF]">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A3B8D7] group-hover:text-[#00D4FF]" />
                </a>

                {/* Primary Contact Number (Call) */}
                <a
                  href={SITE_CONFIG.contactNumberTel}
                  className="group flex items-start gap-4 rounded-2xl border border-[#0066FF]/50 bg-[#0A162B] p-4 sm:p-5 transition-all hover:border-[#00D4FF]/75"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0066FF]/25 text-[#00D4FF] transition-colors group-hover:bg-gradient-to-r group-hover:from-[#0066FF] group-hover:to-[#00D4FF] group-hover:text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A3B8D7]">
                      Contact Number (Call)
                    </p>
                    <p className="mt-1 text-base font-semibold text-white group-hover:text-[#00D4FF]">
                      {SITE_CONFIG.contactNumberDisplay}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A3B8D7] group-hover:text-[#00D4FF]" />
                </a>

                {/* WhatsApp Only (8610085901) */}
                <a
                  href={whatsappOnlyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-[#0066FF]/50 bg-[#0A162B] p-4 sm:p-5 transition-all hover:border-[#00D4FF]/75"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#00D4FF]/15 text-[#00D4FF] transition-colors group-hover:bg-gradient-to-r group-hover:from-[#0066FF] group-hover:to-[#00D4FF] group-hover:text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A3B8D7]">
                      WhatsApp Only
                    </p>
                    <p className="mt-1 text-base font-semibold text-white group-hover:text-[#00D4FF]">
                      {SITE_CONFIG.whatsappNumberDisplay}
                    </p>
                    <p className="mt-0.5 text-xs text-[#A3B8D7]">
                      Chat with us directly on WhatsApp
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A3B8D7] group-hover:text-[#00D4FF]" />
                </a>

                {/* Instagram */}
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-[#0066FF]/50 bg-[#0A162B] p-4 sm:p-5 transition-all hover:border-[#00D4FF]/75"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0066FF]/25 text-[#00D4FF] transition-colors group-hover:bg-gradient-to-r group-hover:from-[#0066FF] group-hover:to-[#00D4FF] group-hover:text-white">
                    <InstagramIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A3B8D7]">
                      Instagram
                    </p>
                    <p className="mt-1 text-base font-semibold text-white group-hover:text-[#00D4FF]">
                      {SITE_CONFIG.instagramHandle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A3B8D7] group-hover:text-[#00D4FF]" />
                </a>
              </div>
            </motion.div>

            {/* Right Column: Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <ContactForm initialCourse={preselectedCourse} />
            </motion.div>
          </div>
        </div>
      </section>

      <FAQSection />
    </PageTransition>
  )
}
