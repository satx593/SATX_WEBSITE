import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'

const FAQS = [
  {
    question: 'Are SATX Academy courses suitable for complete beginners?',
    answer:
      'Yes. Our programs follow a structured Beginner-to-Advanced path—starting with core programming or IT fundamentals before progressing to frameworks, cloud deployment, and real-time projects.',
  },
  {
    question: 'How practical are the training sessions?',
    answer:
      'Every module is centered on live interactive classes, hands-on coding exercises, and real-world project builds so you apply concepts directly rather than memorizing slides.',
  },
  {
    question: 'How do I enquire about schedules, syllabus, or enrollment?',
    answer:
      'Click any "Enquire Now" button on a course card or use our Contact Us form to send your details directly to our WhatsApp channel (+91 9043502053), or call us at 9043502053 / 8610085901.',
  },
  {
    question: 'Do courses include interview preparation and career guidance?',
    answer:
      'Yes. Alongside technical training and real-time projects, learners receive interview preparation, technical Q&A practice, and structured career guidance.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="relative border-t border-white/5 bg-transparent py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0066FF]/60 bg-[#0A162B] px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Quick Answers</span>
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#00D4FF]/65 bg-[#0A162B]'
                    : 'border-[#0066FF]/40 bg-[#0A162B]/70 hover:border-[#0066FF]/75'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#00D4FF] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm sm:text-base leading-relaxed text-[#A3B8D7]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
