import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Target,
  Compass,
  Code2,
  Cpu,
  Users,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Terminal,
} from 'lucide-react'

const TRAINING_PILLARS = [
  {
    step: '01',
    title: 'Strong Technical Foundations',
    description:
      'Every learner starts by mastering core programming logic, architecture principles, and clean coding habits before moving to complex frameworks.',
    icon: Terminal,
  },
  {
    step: '02',
    title: 'Hands-On Practical Labs',
    description:
      'Concepts are immediately applied in live coding sessions, debugging exercises, and guided system builds rather than passive slide lectures.',
    icon: Code2,
  },
  {
    step: '03',
    title: 'Real-World Project Execution',
    description:
      'Learners build industry-aligned applications—from full-stack platforms and cloud deployments to data pipelines and network setups.',
    icon: Cpu,
  },
  {
    step: '04',
    title: 'Career & Interview Readiness',
    description:
      'Structured technical interview practice, portfolio review, and practical mentorship prepare learners to transition confidently into IT roles.',
    icon: Briefcase,
  },
]

const WHY_LEARN_POINTS = [
  {
    title: 'Practical Over Passive Theory',
    description:
      'Training sessions prioritize writing real code, solving practical problems, and understanding how production tools fit together.',
  },
  {
    title: 'Industry-Relevant Curriculum',
    description:
      'Course tracks focus on technologies actively used across modern software engineering, cloud infrastructure, data science, and networking.',
  },
  {
    title: 'Dedicated Mentor Guidance',
    description:
      'Interactive classes allow learners to ask questions directly, debug code alongside mentors, and get clear technical feedback.',
  },
  {
    title: 'Career-Focused Development',
    description:
      'From foundational skills to portfolio projects and interview preparation, every stage supports sustainable IT career growth.',
  },
]

export function AboutSection() {
  return (
    <div className="space-y-12 sm:space-y-14">
      {/* Who We Are */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 space-y-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/60 bg-[#0A162B] px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
            Who We Are
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
            A Practical Technology Training Institute Built for Modern Careers
          </h2>
          <p className="text-base leading-relaxed text-[#A3B8D7]">
            SATX Academy is a dedicated IT training institute committed to closing the gap
            between academic concepts and real-world software engineering. We believe true
            technical confidence comes from building real systems, solving real problems, and
            practicing alongside experienced mentors.
          </p>
          <p className="text-base leading-relaxed text-[#A3B8D7]">
            Guided by our core philosophy —{' '}
            <span className="font-semibold text-[#00D4FF]">Learn. Build. Grow.</span> — we
            equip aspiring developers, cloud engineers, data practitioners, and IT specialists
            with practical skills that translate directly into workplace readiness.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-2xl border border-[#0066FF]/60 bg-[#0A162B] p-6 sm:p-7 glow-blue">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#00D4FF]/20 blur-3xl" />
            <div className="relative space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0066FF]/30 text-[#00D4FF]">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
                    SATX Philosophy
                  </p>
                  <h3 className="font-display text-lg font-bold text-white">
                    Learn. Build. Grow.
                  </h3>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-white/10 pt-4">
                {[
                  {
                    label: 'Learn',
                    text: 'Master core IT concepts through live, interactive instruction.',
                  },
                  {
                    label: 'Build',
                    text: 'Apply every topic through hands-on coding and real-time projects.',
                  },
                  {
                    label: 'Grow',
                    text: 'Develop interview confidence and career-ready technical fluency.',
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#0066FF]/30 bg-[#040B18]/75 p-3"
                  >
                    <span className="font-mono text-xs font-bold uppercase text-[#00D4FF]">
                      {item.label}
                    </span>
                    <p className="mt-1 text-sm text-[#A3B8D7]">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Our Mission & Our Vision */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-[#0066FF]/50 bg-[#0A162B] p-6 sm:p-7 transition-colors hover:border-[#00D4FF]/70"
        >
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#0066FF]/60 bg-[#0066FF]/25 text-[#00D4FF]">
            <Target className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">Our Mission</h2>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#A3B8D7]">
            To deliver accessible, practical, and industry-focused IT training that empowers
            learners to build strong technical foundations, create meaningful software and
            infrastructure projects, and step into technology careers with confidence.
          </p>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="rounded-2xl border border-[#0066FF]/50 bg-[#0A162B] p-6 sm:p-7 transition-colors hover:border-[#00D4FF]/70"
        >
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#0066FF]/60 bg-[#0066FF]/25 text-[#00D4FF]">
            <Compass className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">Our Vision</h2>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#A3B8D7]">
            To shape a generation of capable, adaptable IT professionals who think critically,
            engineer reliable solutions, and continuously grow alongside evolving cloud, full
            stack, data, and AI technologies.
          </p>
        </motion.article>
      </section>

      {/* Our Training Approach */}
      <section>
        <div className="max-w-2xl mb-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/60 bg-[#0A162B] px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
            Our Training Approach
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
            Structured from First Principles to Production Readiness
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#A3B8D7]">
            Every program follows a practical progression designed to turn conceptual
            understanding into hands-on engineering capability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINING_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group rounded-2xl border border-[#0066FF]/45 bg-[#0A162B] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00D4FF]/75"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0066FF]/25 text-[#00D4FF] transition-colors group-hover:bg-gradient-to-r group-hover:from-[#0066FF] group-hover:to-[#00D4FF] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-[#0066FF] group-hover:text-[#00D4FF]">
                    STEP {pillar.step}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A3B8D7]">
                  {pillar.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Why Learn With Us? */}
      <section className="rounded-3xl border border-[#0066FF]/60 bg-gradient-to-br from-[#0A162B] via-[#040B18] to-[#062356]/70 p-6 sm:p-9 lg:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/60 bg-[#040B18]/80 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
              Why Learn With Us?
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Focused Mentorship. Real Practice. Clear Direction.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#A3B8D7]">
              Whether you are starting from zero or advancing your technical stack, SATX
              Academy gives you structured guidance and practical experience every step of the
              way.
            </p>
            <div className="pt-1">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00D4FF] px-6 py-3 text-sm font-bold text-white transition-all hover:brightness-110"
              >
                <span>Explore Our Courses</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_LEARN_POINTS.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl border border-[#0066FF]/35 bg-[#040B18]/80 p-5 transition-colors hover:border-[#00D4FF]/65"
              >
                <CheckCircle2 className="h-5 w-5 text-[#00D4FF] mb-2.5" />
                <h3 className="font-display text-base font-bold text-white">{point.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#A3B8D7]">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
