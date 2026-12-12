import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Video,
  Code2,
  FolderGit2,
  UserCheck,
  GraduationCap,
  Terminal,
  Briefcase,
  MessageSquareCode,
  Compass,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { SEOHead } from '../components/SEOHead'
import { PageTransition } from '../components/PageTransition'
import { Hero } from '../components/Hero'
import { TechMarquee } from '../components/TechMarquee'
import { CourseGrid } from '../components/CourseGrid'
import { CareerTracksSection } from '../components/CareerTracksSection'
import { FAQSection } from '../components/FAQSection'
import { COURSES } from '../data/courses'

const WHY_CHOOSE_FEATURES = [
  {
    title: 'Live Interactive Classes',
    description:
      'Learn directly in real-time sessions with clear explanations, live demonstrations, and instant doubt resolution.',
    icon: Video,
  },
  {
    title: 'Hands-on Practical Training',
    description:
      'Go beyond slides by writing code, configuring tools, and practicing workflows from day one.',
    icon: Code2,
  },
  {
    title: 'Real-time Projects',
    description:
      'Build practical industry-style applications and infrastructure setups you can confidently explain and showcase.',
    icon: FolderGit2,
  },
  {
    title: 'Expert Mentorship',
    description:
      'Receive structured feedback, debugging guidance, and continuous technical support throughout your journey.',
    icon: UserCheck,
  },
]

const LEARNING_EXPERIENCE = [
  {
    step: '01',
    title: 'Beginner to Advanced Learning',
    description:
      'Start with strong core fundamentals and progressively advance into modern production frameworks and architecture.',
    icon: GraduationCap,
  },
  {
    step: '02',
    title: 'Practical Coding Sessions',
    description:
      'Reinforce every concept through guided coding labs, problem-solving exercises, and clean implementation habits.',
    icon: Terminal,
  },
  {
    step: '03',
    title: 'Industry-Oriented Projects',
    description:
      'Work on real-world problem statements across full stack engineering, cloud deployment, data pipelines, and networking.',
    icon: FolderGit2,
  },
  {
    step: '04',
    title: 'Interview Preparation',
    description:
      'Practice core technical concepts, coding explanations, and scenario-based discussions to build interview readiness.',
    icon: MessageSquareCode,
  },
  {
    step: '05',
    title: 'Career Guidance',
    description:
      'Get clear roadmap direction on specialization paths, portfolio presentation, and long-term IT career growth.',
    icon: Compass,
  },
]

export function HomePage() {
  const popularCourses = COURSES.filter((course) => course.popular)

  return (
    <PageTransition>
      <SEOHead
        title="SATX Academy | Practical IT Training for Career Development"
        description="Build your future with practical IT skills at SATX Academy. Learn Python, Java, Full Stack, React JS, AWS Cloud, Data Science & AI, and Networking. Learn. Build. Grow."
      />

      {/* Hero Section */}
      <Hero />

      {/* Tools & Technologies Strip */}
      <TechMarquee />

      {/* Why Choose SATX Academy? */}
      <section className="relative bg-transparent py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-9 sm:mb-11">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/60 bg-[#0A162B] px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Why SATX Academy</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Why Choose SATX Academy?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A3B8D7]">
              Designed for practical skill mastery—combining interactive instruction, real
              coding practice, and career-focused mentorship.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_FEATURES.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-[#0066FF]/45 bg-[#0A162B] p-6 transition-all duration-300 hover:border-[#00D4FF]/75 hover:shadow-[0_16px_40px_-14px_rgba(0,102,255,0.55)]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#0066FF]/60 bg-[#0066FF]/20 text-[#00D4FF] transition-colors group-hover:bg-gradient-to-r group-hover:from-[#0066FF] group-hover:to-[#00D4FF] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A3B8D7]">
                    {feature.description}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="relative border-t border-white/5 bg-gradient-to-b from-transparent via-[#062356]/30 to-transparent py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-9">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/60 bg-[#0A162B] px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
                Career Tracks
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Popular Courses
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#A3B8D7]">
                Practical, project-driven programs built around high-demand IT skills.
              </p>
            </div>

            <Link
              to="/courses"
              className="group inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-[#0066FF]/70 bg-[#0A162B] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-[#00D4FF] hover:text-[#00D4FF]"
            >
              <span>View All {COURSES.length} Courses</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <CourseGrid courses={popularCourses} />
        </div>
      </section>

      {/* Interactive Career Tracks Explorer */}
      <CareerTracksSection />

      {/* Learning Experience */}
      <section className="relative border-t border-white/5 bg-transparent py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/60 bg-[#0A162B] px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
                Learning Experience
              </span>
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl leading-tight">
                A Complete Path from Fundamentals to Career Confidence
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#A3B8D7]">
                Every stage at SATX Academy is structured to help you understand deeply,
                build consistently, and step into technical interviews prepared.
              </p>
              <div className="rounded-2xl border border-[#0066FF]/50 bg-[#0A162B] p-5">
                <div className="flex items-center gap-3">
                  <Briefcase className="h-5 w-5 text-[#00D4FF]" />
                  <span className="font-mono text-sm font-semibold text-white">
                    Learn. Build. Grow.
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-[#A3B8D7]">
                  Practical IT training focused on real capabilities rather than rote
                  memorization.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {LEARNING_EXPERIENCE.map((item, idx) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.07 }}
                    className="group flex items-start gap-4 rounded-2xl border border-[#0066FF]/45 bg-[#0A162B] p-5 sm:p-6 transition-all duration-300 hover:border-[#00D4FF]/70"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0066FF]/25 text-[#00D4FF] transition-colors group-hover:bg-gradient-to-r group-hover:from-[#0066FF] group-hover:to-[#00D4FF] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-white">
                          {item.title}
                        </h3>
                        <span className="font-mono text-xs font-semibold text-[#00D4FF]">
                          {item.step}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A3B8D7]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <FAQSection />

      {/* Call To Action */}
      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-[#0066FF]/70 bg-gradient-to-br from-[#062356] via-[#0A162B] to-[#040B18] px-6 py-14 text-center sm:px-12 sm:py-18 glow-blue"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-tech-dots opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-[#00D4FF]/20 blur-[110px]"
            />

            <div className="relative mx-auto max-w-2xl space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/40 bg-[#040B18]/80 px-4 py-1 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
                Learn. Build. Grow.
              </span>
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Your IT Career Starts Here!
              </h2>
              <p className="text-base sm:text-lg text-[#A3B8D7]">
                Take the next step towards your technology career with practical learning and
                expert guidance.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/courses"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00D4FF] px-8 py-4 text-sm sm:text-base font-bold text-white transition-all hover:brightness-110 hover:-translate-y-0.5 shadow-[0_0_32px_-6px_rgba(0,212,255,0.65)]"
                >
                  <span>Explore Our Courses</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.5] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
