import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import {
  COURSE_CATEGORIES,
  type Course,
  type CourseCategory,
} from '../data/courses'
import { CourseCard } from './CourseCard'
import { CourseModal } from './CourseModal'

interface CourseGridProps {
  courses: Course[]
  showFilters?: boolean
  initialCategory?: CourseCategory
}

export function CourseGrid({
  courses,
  showFilters = false,
  initialCategory = 'All',
}: CourseGridProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CourseCategory>(initialCategory)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCourse, setActiveCourse] = useState<Course | null>(null)

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return courses.filter((course) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        course.categories.includes(selectedCategory)
      const matchesQuery =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.shortDescription.toLowerCase().includes(query) ||
        course.tags.some((t) => t.toLowerCase().includes(query))
      return matchesCategory && matchesQuery
    })
  }, [courses, selectedCategory, searchQuery])

  return (
    <div>
      {showFilters && (
        <div className="mb-6 space-y-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Course Categories"
              className="flex flex-wrap items-center gap-2"
            >
              {COURSE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#0066FF] to-[#00D4FF] text-white shadow-[0_0_24px_-6px_rgba(0,212,255,0.6)]'
                        : 'border border-[#0066FF]/45 bg-[#0A162B] text-[#A3B8D7] hover:border-[#00D4FF]/70 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-80 xl:w-64 shrink-0">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3B8D7]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses or skills..."
                aria-label="Search courses or skills"
                className="w-full rounded-xl border border-[#0066FF]/45 bg-[#0A162B] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#A3B8D7]/70 focus:border-[#00D4FF] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#A3B8D7]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#00D4FF]" />
            <span>
              Showing <strong className="text-white">{filteredCourses.length}</strong>{' '}
              {filteredCourses.length === 1 ? 'program' : 'programs'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </span>
          </div>
        </div>
      )}

      {/* Responsive Course Cards Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredCourses.map((course, idx) => (
            <CourseCard
              key={course.id}
              course={course}
              index={idx}
              onViewDetails={setActiveCourse}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#0066FF]/40 bg-[#0A162B] p-12 text-center">
          <p className="font-display text-lg font-bold text-white">
            No matching courses found
          </p>
          <p className="mt-2 text-sm text-[#A3B8D7]">
            Try clearing your search or selecting another category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All')
              setSearchQuery('')
            }}
            className="mt-5 inline-flex items-center rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00D4FF] px-5 py-2.5 text-sm font-bold text-white hover:brightness-110"
          >
            Reset Filters
          </button>
        </div>
      )}

      <CourseModal course={activeCourse} onClose={() => setActiveCourse(null)} />
    </div>
  )
}
