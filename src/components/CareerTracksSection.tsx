import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Layers,
  Cloud,
  BrainCircuit,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react'
import { getCourseWhatsAppUrl } from '../data/siteConfig'

const TRACKS = [
  {
    id: 'fullstack',
    label: 'Full Stack & Web',
    icon: Layers,
    headline: 'Build End-to-End Web Applications',
    description:
      'Start with responsive HTML, CSS, JavaScript & React JS, then scale into Python Django or Java Spring Boot backends with MySQL & MongoDB.',
    steps: [
      'Responsive UI with HTML5, CSS3, Bootstrap & Tailwind',
      'Dynamic SPAs with React.js, Hooks, Router & APIs',
      'Backend REST APIs using Python Django or Java Spring Boot',
      'Database design, Git workflows, AI tools & cloud deployment',
    ],
    courses: ['Web Development', 'React JS Development', 'Python Full Stack Development with AI', 'Java Full Stack Development'],
    categoryLink: '/courses?category=Full+Stack+Development',
  },
  {
    id: 'cloud',
    label: 'Cloud & Networking',
    icon: Cloud,
    headline: 'Architect Resilient Cloud & Network Systems',
    description:
      'Master TCP/IP networking, routing, switching, firewalls, and Linux before designing scalable AWS cloud infrastructures.',
    steps: [
      'OSI & TCP/IP fundamentals, IP subnetting & VLANs',
      'Routing, switching, VPNs, firewalls & Linux networking',
      'AWS Compute (EC2), Storage (S3) & Managed Databases (RDS)',
      'VPC networking, IAM security & CloudWatch monitoring',
    ],
    courses: ['Networking & Infrastructure', 'Cloud Computing with AWS'],
    categoryLink: '/courses?category=Cloud+%26+DevOps',
  },
  {
    id: 'ai',
    label: 'Data Science & AI',
    icon: BrainCircuit,
    headline: 'Turn Data into Intelligent AI Systems',
    description:
      'Progress from Core Python and exploratory data analysis into Machine Learning, Deep Learning, and Generative AI with LLMs.',
    steps: [
      'Python programming, Jupyter, Pandas, NumPy & Seaborn',
      'Machine Learning pipelines with Scikit-learn',
      'Deep Learning models using TensorFlow, Keras & PyTorch',
      'Generative AI, Prompt Engineering & LangChain apps',
    ],
    courses: ['Core Python Programming', 'Data Science & Artificial Intelligence'],
    categoryLink: '/courses?category=Data+Science+%26+AI',
  },
] as const

export function CareerTracksSection() {
  const [activeId, setActiveId] = useState<string>(TRACKS[0].id)
  const activeTrack = TRACKS.find((t) => t.id === activeId) ?? TRACKS[0]
  const ActiveIcon = activeTrack.icon

  return (
    <section className="relative border-t border-white/5 bg-transparent py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/60 bg-[#0A162B] px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
            Interactive Career Tracks
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Learn • Build • Deploy • Grow
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A3B8D7]">
            Explore how our practical courses connect into clear specialization pathways.
          </p>
        </div>

        {/* Track Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {TRACKS.map((track) => {
            const Icon = track.icon
            const isSelected = track.id === activeId
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveId(track.id)}
                className={`inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#0066FF] to-[#00D4FF] text-white shadow-[0_0_26px_-6px_rgba(0,212,255,0.65)]'
                    : 'border border-[#0066FF]/45 bg-[#0A162B] text-[#A3B8D7] hover:border-[#00D4FF]/70 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{track.label}</span>
              </button>
            )
          })}
        </div>

        {/* Active Track Panel */}
        <motion.div
          key={activeTrack.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-3xl border border-[#0066FF]/55 bg-gradient-to-br from-[#0A162B] via-[#061126] to-[#040B18] p-6 sm:p-10 glow-blue"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#00D4FF]/40 bg-[#0066FF]/25 text-[#00D4FF]">
                <ActiveIcon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {activeTrack.headline}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#A3B8D7]">
                {activeTrack.description}
              </p>

              <ul className="space-y-3 pt-1">
                {activeTrack.steps.map((step) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-white">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to={activeTrack.categoryLink}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00D4FF] px-6 py-3 text-sm font-bold text-white hover:brightness-110"
                >
                  <span>View Track Courses</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={getCourseWhatsAppUrl(activeTrack.label)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0066FF]/60 bg-[#040B18]/80 px-5 py-3 text-sm font-semibold text-white hover:border-[#00D4FF] hover:text-[#00D4FF]"
                >
                  <MessageCircle className="h-4 w-4 text-[#00D4FF]" />
                  <span>Ask Mentor on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00D4FF] mb-2">
                Included Programs
              </p>
              {activeTrack.courses.map((courseName, index) => (
                <div
                  key={courseName}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#0066FF]/40 bg-[#040B18]/80 p-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0066FF]/30 font-mono text-xs font-bold text-[#00D4FF]">
                      0{index + 1}
                    </span>
                    <span className="text-sm font-semibold text-white truncate">
                      {courseName}
                    </span>
                  </div>
                  <Link
                    to={activeTrack.categoryLink}
                    aria-label={`Explore ${courseName}`}
                    className="shrink-0 text-xs font-semibold text-[#00D4FF] hover:underline"
                  >
                    Explore
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
