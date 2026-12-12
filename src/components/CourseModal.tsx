import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  X,
  CheckCircle2,
  MessageCircle,
  BookOpen,
  Layers,
  ArrowRight,
} from 'lucide-react'
import type { Course } from '../data/courses'
import { getCourseWhatsAppUrl } from '../data/siteConfig'

interface CourseModalProps {
  course: Course | null
  onClose: () => void
}

export function CourseModal({ course, onClose }: CourseModalProps) {
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    setImgError(false)
  }, [course?.id])

  useEffect(() => {
    if (!course) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [course, onClose])

  return (
    <AnimatePresence>
      {course && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040B18]/85 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#0066FF]/70 bg-[#0A162B] shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close course details"
              className="sticky top-4 float-right mr-4 mt-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#040B18]/90 text-white transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* 16:9 Poster Banner */}
            <div className="relative aspect-video w-full overflow-hidden bg-[#040B18] border-b border-[#0066FF]/40">
              {!imgError ? (
                <img
                  src={course.image}
                  alt={course.imageAlt}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#040B18] via-[#062356] to-[#0A162B] p-8 text-center">
                  <Layers className="h-10 w-10 text-[#00D4FF] mb-2" />
                  <p className="font-display text-xl font-bold text-white">{course.title}</p>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {course.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-[#0066FF]/60 bg-[#0066FF]/20 px-3 py-1 text-xs font-medium text-[#00D4FF]"
                    >
                      {cat}
                    </span>
                  ))}
                  <span className="rounded-full border border-white/10 bg-[#040B18]/70 px-3 py-1 text-xs text-[#A3B8D7]">
                    {course.level}
                  </span>
                </div>

                <h2
                  id="course-modal-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-white"
                >
                  {course.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A3B8D7]">
                  {course.fullDescription}
                </p>
              </div>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#0066FF]/50 bg-[#040B18]/80 px-3 py-1 font-mono text-xs text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Key Highlights */}
              <div className="rounded-xl border border-[#0066FF]/40 bg-[#040B18]/65 p-5">
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#00D4FF]" />
                  <span>What You Will Master</span>
                </h3>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {course.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#A3B8D7]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Curriculum Modules */}
              <div>
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-white mb-3">
                  <BookOpen className="h-4 w-4 text-[#00D4FF]" />
                  <span>Core Curriculum Outline</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {course.modules.map((mod, idx) => (
                    <div
                      key={mod.title}
                      className="rounded-xl border border-white/10 bg-[#040B18]/65 p-4"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#00D4FF]">
                        Module 0{idx + 1}
                      </p>
                      <h4 className="mt-1 text-sm font-semibold text-white">
                        {mod.title}
                      </h4>
                      <ul className="mt-2.5 space-y-1.5">
                        {mod.topics.map((topic) => (
                          <li key={topic} className="text-xs text-[#A3B8D7]">
                            • {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-white/10">
                <a
                  href={getCourseWhatsAppUrl(course.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00D4FF] px-6 py-3.5 text-sm font-bold text-white transition-all hover:brightness-110 shadow-[0_0_24px_-6px_rgba(0,212,255,0.6)]"
                >
                  <MessageCircle className="h-4 w-4 stroke-[2.4]" />
                  <span>Enquire Now on WhatsApp</span>
                </a>

                <Link
                  to={`/contact?course=${encodeURIComponent(course.title)}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0066FF]/70 bg-[#040B18]/80 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF]"
                >
                  <span>Fill Enquiry Form</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
