import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { SEOHead } from '../components/SEOHead'
import { PageTransition } from '../components/PageTransition'
import { CourseGrid } from '../components/CourseGrid'
import {
  COURSES,
  COURSE_CATEGORIES,
  type CourseCategory,
} from '../data/courses'

export function CoursesPage() {
  const [searchParams] = useSearchParams()
  const rawCategory = searchParams.get('category')
  const initialCategory: CourseCategory =
    rawCategory && COURSE_CATEGORIES.includes(rawCategory as CourseCategory)
      ? (rawCategory as CourseCategory)
      : 'All'

  return (
    <PageTransition>
      <SEOHead
        title="Courses | SATX Academy — Practical IT Training Programs"
        description="Explore practical IT courses at SATX Academy including Python Full Stack with AI, Java Full Stack, Cloud Computing with AWS, Data Science & AI, React JS, Web Development, and Networking."
      />

      {/* Compact Page Header */}
      <section className="relative overflow-hidden border-b border-white/5 bg-[#040B18]/60 pt-8 pb-7 sm:pt-10 sm:pb-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-1/4 h-64 w-64 rounded-full bg-[#0066FF]/30 blur-[110px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/70 bg-[#0A162B] px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>SATX Course Catalog</span>
            </span>
            <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              Practical IT Training Courses
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#A3B8D7]">
              Choose from industry-aligned programs designed around hands-on coding,
              real-world projects, and structured career mentorship.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid + Filters */}
      <section className="bg-transparent pt-7 pb-14 sm:pt-9 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CourseGrid
            key={initialCategory}
            courses={COURSES}
            showFilters
            initialCategory={initialCategory}
          />
        </div>
      </section>
    </PageTransition>
  )
}
