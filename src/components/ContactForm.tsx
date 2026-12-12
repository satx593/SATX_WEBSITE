import { useEffect, useState, type FormEvent } from 'react'
import { MessageCircle, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { COURSES } from '../data/courses'
import { getWhatsAppUrl } from '../data/siteConfig'

interface ContactFormProps {
  initialCourse?: string
}

interface FormState {
  fullName: string
  email: string
  phone: string
  course: string
  message: string
}

export function ContactForm({ initialCourse = '' }: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    course: initialCourse || COURSES[0].title,
    message: '',
  })
  const [error, setError] = useState<string | null>(null)
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null)

  useEffect(() => {
    if (initialCourse) {
      setForm((prev) => ({ ...prev, course: initialCourse }))
    }
  }, [initialCourse])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)

    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please fill in your Full Name, Email Address, and Phone Number.')
      return
    }

    const lines = [
      'Hi SATX Academy, I would like to submit an enquiry:',
      `• Full Name: ${form.fullName.trim()}`,
      `• Email: ${form.email.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      `• Interested Course: ${form.course}`,
      form.message.trim() ? `• Message: ${form.message.trim()}` : '',
    ].filter(Boolean)

    const whatsappUrl = getWhatsAppUrl(lines.join('\n'))
    setSubmittedUrl(whatsappUrl)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#0066FF]/60 bg-[#0A162B] p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(0,102,255,0.45)] space-y-5"
    >
      <div className="border-b border-white/10 pb-4">
        <span className="font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
          Direct WhatsApp Enquiry
        </span>
        <h2 className="mt-1 font-display text-2xl font-bold text-white">
          Send Us a Message
        </h2>
        <p className="mt-1 text-sm text-[#A3B8D7]">
          Fill out the form below and continue directly on WhatsApp with our admissions team.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-sm text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {submittedUrl && (
        <div
          role="status"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#00D4FF]/50 bg-[#0066FF]/15 p-4 text-sm text-white"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
            <span>
              WhatsApp message prepared! If it didn&apos;t open automatically, use the button.
            </span>
          </div>
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#0066FF] to-[#00D4FF] px-3.5 py-2 text-xs font-bold text-white hover:brightness-110"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Open WhatsApp</span>
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#A3B8D7] mb-2">
            Full Name <span className="text-[#00D4FF]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-[#0066FF]/50 bg-[#040B18] px-4 py-3 text-sm text-white placeholder:text-[#A3B8D7]/60 focus:border-[#00D4FF] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#A3B8D7] mb-2">
            Email Address <span className="text-[#00D4FF]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#0066FF]/50 bg-[#040B18] px-4 py-3 text-sm text-white placeholder:text-[#A3B8D7]/60 focus:border-[#00D4FF] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#A3B8D7] mb-2">
            Phone Number <span className="text-[#00D4FF]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            placeholder="Enter your phone number"
            className="w-full rounded-xl border border-[#0066FF]/50 bg-[#040B18] px-4 py-3 text-sm text-white placeholder:text-[#A3B8D7]/60 focus:border-[#00D4FF] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="course" className="block text-xs font-semibold uppercase tracking-wider text-[#A3B8D7] mb-2">
            Interested Course
          </label>
          <select
            id="course"
            name="course"
            value={form.course}
            onChange={(e) => setForm((p) => ({ ...p, course: e.target.value }))}
            className="w-full rounded-xl border border-[#0066FF]/50 bg-[#040B18] px-4 py-3 text-sm text-white focus:border-[#00D4FF] focus:outline-none"
          >
            {COURSES.map((course) => (
              <option key={course.id} value={course.title}>
                {course.title}
              </option>
            ))}
            <option value="General Career Guidance">General Career Guidance</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#A3B8D7] mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
          placeholder="Tell us about your learning goals, preferred schedule, or questions..."
          className="w-full resize-y rounded-xl border border-[#0066FF]/50 bg-[#040B18] px-4 py-3 text-sm text-white placeholder:text-[#A3B8D7]/60 focus:border-[#00D4FF] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00D4FF] px-6 py-3.5 text-sm sm:text-base font-bold text-white transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 shadow-[0_0_28px_-6px_rgba(0,212,255,0.65)] cursor-pointer"
      >
        <Send className="h-4 w-4 stroke-[2.3]" />
        <span>Send Enquiry</span>
      </button>
    </form>
  )
}
