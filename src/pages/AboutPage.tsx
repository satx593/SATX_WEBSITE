import { motion } from 'framer-motion'
import { Cpu } from 'lucide-react'
import { SEOHead } from '../components/SEOHead'
import { PageTransition } from '../components/PageTransition'
import { AboutSection } from '../components/AboutSection'

export function AboutPage() {
  return (
    <PageTransition>
      <SEOHead
        title="About Us | SATX Academy — Empowering IT Professionals"
        description="SATX Academy focuses on practical IT training and career development by helping learners build strong technical foundations, develop industry-relevant skills, and gain hands-on experience."
      />

      {/* Compact Page Hero Banner */}
      <section className="relative overflow-hidden border-b border-white/5 bg-[#040B18]/60 pt-8 pb-7 sm:pt-10 sm:pb-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full bg-[#0066FF]/35 blur-[110px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/70 bg-[#0A162B] px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
              <Cpu className="h-3.5 w-3.5" />
              <span>About SATX Academy</span>
            </span>
            <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl leading-tight">
              Empowering the Next Generation of IT Professionals
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#A3B8D7]">
              SATX Academy focuses on practical IT training and career development by helping
              learners build strong technical foundations, develop industry-relevant skills,
              and gain hands-on experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main About Content */}
      <section className="bg-transparent pt-8 pb-14 sm:pt-10 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AboutSection />
        </div>
      </section>
    </PageTransition>
  )
}
