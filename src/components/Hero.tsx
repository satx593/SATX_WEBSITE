import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Code2,
  Cloud,
  Cpu,
  Database,
  Network,
  Terminal,
  Sparkles,
  Layers,
} from 'lucide-react'

const FLOATING_ICONS = [
  { Icon: Code2, label: 'Code', position: 'top-14 left-8 lg:left-16', delay: 0 },
  { Icon: Cloud, label: 'Cloud', position: 'top-24 right-10 lg:right-24', delay: 0.8 },
  { Icon: Database, label: 'Data', position: 'bottom-20 left-10 lg:left-24', delay: 1.4 },
  { Icon: Network, label: 'Network', position: 'bottom-16 right-12 lg:right-20', delay: 0.4 },
]

const STACK_MODULES = [
  {
    icon: Terminal,
    title: 'Full Stack & Programming',
    subtitle: 'Python · Java · React JS · Web Dev',
  },
  {
    icon: Cloud,
    title: 'Cloud & Infrastructure',
    subtitle: 'AWS Architecture · Networking',
  },
  {
    icon: Cpu,
    title: 'Data Science & AI',
    subtitle: 'Machine Learning · Generative AI',
  },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#040B18]/60 pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
      {/* Background Tech Grid & Ambient Royal Blue / Cyan Gradients */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.4, 0.6, 0.4], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-36 -left-24 h-[480px] w-[480px] rounded-full bg-[#0066FF]/35 blur-[140px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.22, 0.38, 0.22], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute top-1/4 -right-24 h-[400px] w-[400px] rounded-full bg-[#00D4FF]/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#040B18] to-transparent"
      />

      {/* Subtle Floating Technology Icons */}
      {FLOATING_ICONS.map(({ Icon, label, position, delay }) => (
        <motion.div
          key={label}
          aria-hidden="true"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay }}
          className={`pointer-events-none hidden xl:flex absolute ${position} h-11 w-11 items-center justify-center rounded-xl border border-[#0066FF]/50 bg-[#0A162B]/85 text-[#00D4FF] backdrop-blur-md shadow-[0_0_24px_rgba(0,102,255,0.35)]`}
        >
          <Icon className="h-5 w-5" />
        </motion.div>
      ))}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Copy & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#00D4FF]/40 bg-[#0A162B]/90 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#A3B8D7] shadow-[0_0_28px_-8px_rgba(0,212,255,0.45)]"
            >
              <Sparkles className="h-4 w-4 text-[#00D4FF]" />
              <span>Practical IT Training for Career Development</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]"
            >
              Build Your Future with{' '}
              <span className="bg-gradient-to-r from-[#00D4FF] via-[#4DE1FF] to-white bg-clip-text text-transparent">
                Practical IT Skills
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="max-w-2xl text-base leading-relaxed text-[#A3B8D7] sm:text-lg"
            >
              Learn industry-relevant technologies, gain hands-on experience, build real-world
              projects, and prepare for your dream IT career with SATX Academy.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1"
            >
              <Link
                to="/courses"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00D4FF] px-7 py-3.5 text-sm sm:text-base font-bold text-white transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 shadow-[0_0_32px_-6px_rgba(0,212,255,0.65)]"
              >
                <span>Explore Courses</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5] transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0066FF]/70 bg-[#0A162B]/90 px-7 py-3.5 text-sm sm:text-base font-semibold text-white transition-all duration-200 hover:border-[#00D4FF] hover:text-[#00D4FF] hover:-translate-y-0.5"
              >
                <span>Contact Us</span>
              </Link>
            </motion.div>

            {/* Brand Mantra Pill Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-[#A3B8D7]"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[#00D4FF]">
                <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
                Learn. Build. Grow.
              </span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span>Live Interactive Sessions</span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span>Real-World Project Workflow</span>
            </motion.div>
          </div>

          {/* Right Column: Interactive Tech Visual Workspace */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-[#0066FF]/60 bg-[#0A162B]/90 p-5 sm:p-6 backdrop-blur-xl glow-blue">
              {/* Top Window Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0066FF]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="ml-2 font-mono text-xs text-[#A3B8D7]">
                    satx-career-roadmap.tsx
                  </span>
                </div>
                <span className="rounded-md bg-[#0066FF]/25 border border-[#00D4FF]/30 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#00D4FF]">
                  LIVE LABS
                </span>
              </div>

              {/* Code Snippet Banner */}
              <div className="mt-4 rounded-xl border border-[#0066FF]/25 bg-[#040B18]/90 p-4 font-mono text-xs leading-relaxed text-[#A3B8D7]">
                <p>
                  <span className="text-[#00D4FF]">const</span>{' '}
                  <span className="text-white">careerPath</span> ={' '}
                  <span className="text-[#60A5FA]">SATX.train</span>({'{'}
                </p>
                <p className="pl-4">
                  focus: <span className="text-[#00D4FF]">&apos;Practical IT Skills&apos;</span>,
                </p>
                <p className="pl-4">
                  approach: <span className="text-[#00D4FF]">&apos;Hands-On Projects&apos;</span>,
                </p>
                <p className="pl-4">
                  motto: <span className="text-white">&apos;Learn. Build. Grow.&apos;</span>
                </p>
                <p>{'})'}</p>
              </div>

              {/* Training Tracks List */}
              <div className="mt-4 space-y-3">
                {STACK_MODULES.map((mod, idx) => {
                  const Icon = mod.icon
                  return (
                    <motion.div
                      key={mod.title}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.35 + idx * 0.1 }}
                      className="flex items-center gap-3.5 rounded-xl border border-[#0066FF]/40 bg-[#040B18]/65 p-3.5 transition-colors hover:border-[#00D4FF]/70"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0066FF]/25 text-[#00D4FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white truncate">{mod.title}</p>
                        <p className="text-xs text-[#A3B8D7] truncate">{mod.subtitle}</p>
                      </div>
                      <Layers className="h-4 w-4 shrink-0 text-[#0066FF]" />
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
