import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../data/siteConfig'

export function WhatsAppButton() {
  const href = getWhatsAppUrl(
    'Hi SATX Academy, I would like to know more about your IT training courses.'
  )

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SATX Academy on WhatsApp"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.35 }}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00D4FF] text-white font-bold px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_10px_32px_-4px_rgba(0,212,255,0.55)] hover:brightness-110 transition-all"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/30" />
        <MessageCircle className="relative h-5 w-5 fill-white/10 stroke-[2.2]" />
      </span>
      <span className="hidden sm:inline text-sm tracking-tight">Chat on WhatsApp</span>
    </motion.a>
  )
}
