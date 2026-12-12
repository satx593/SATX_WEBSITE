import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, MessageCircle, Layers } from 'lucide-react'
import type { Course } from '../data/courses'
import { getCourseWhatsAppUrl } from '../data/siteConfig'

interface CourseCardProps {
  course: Course
  index?: number
  onViewDetails: (course: Course) => void
}

export function CourseCard({ course, index = 0, onViewDetails }: CourseCardProps) {
  const [imgError, setImgError] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.36) }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#0066FF]/40 bg-[#0A162B] transition-all duration-300 hover:border-[#00D4FF]/80 hover:shadow-[0_18px_42px_-12px_rgba(0,102,255,0.55)]"
    >
      {/* 16:9 Poster Image Container matching the exact uploaded 16:9 posters */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#040B18] border-b border-[#0066FF]/30">
        {!imgError ? (
          <img
            src={course.image}
            alt={course.imageAlt}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#040B18] via-[#062356] to-[#0A162B] p-6 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#0066FF]/60 bg-[#040B18]/80 text-[#00D4FF]">
              <Layers className="h-6 w-6" />
            </div>
            <p className="font-display text-base font-bold text-white">{course.title}</p>
            <p className="mt-1 font-mono text-[11px] text-[#A3B8D7]">
              SATX Academy Program
            </p>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-[#0066FF]/50 bg-[#040B18]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#00D4FF]">
            {course.categories[0]}
          </span>
          <span className="rounded-full border border-white/10 bg-[#040B18]/70 px-2.5 py-0.5 text-[11px] font-medium text-[#A3B8D7]">
            {course.level}
          </span>
        </div>

        <h3 className="font-display text-lg sm:text-xl font-bold text-white transition-colors group-hover:text-[#00D4FF]">
          {course.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#A3B8D7] line-clamp-3">
          {course.shortDescription}
        </p>

        {/* Technology Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#0066FF]/40 bg-[#040B18]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-[#A3B8D7] transition-colors group-hover:border-[#00D4FF]/50 group-hover:text-white"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col xs:flex-row sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(course)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#0066FF]/70 bg-[#040B18]/80 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:border-[#00D4FF] hover:text-[#00D4FF] cursor-pointer"
          >
            <Eye className="h-4 w-4" />
            <span>View Details</span>
          </button>

          <a
            href={getCourseWhatsAppUrl(course.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00D4FF] px-4 py-2.5 text-sm font-bold text-white transition-all hover:brightness-110 shadow-[0_0_22px_-6px_rgba(0,212,255,0.5)]"
          >
            <MessageCircle className="h-4 w-4 stroke-[2.3]" />
            <span>Enquire Now</span>
          </a>
        </div>
      </div>
    </motion.article>
  )
}
