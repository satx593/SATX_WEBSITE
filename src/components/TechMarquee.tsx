const TECH_ITEMS = [
  'Python',
  'Java',
  'Spring Boot',
  'Django',
  'React.js',
  'AWS EC2 & S3',
  'VPC & IAM',
  'TensorFlow',
  'PyTorch',
  'LangChain & AI',
  'MySQL & MongoDB',
  'HTML5 & CSS3',
  'JavaScript ES6+',
  'Git & GitHub',
  'Cisco & Linux Networking',
]

export function TechMarquee() {
  const repeated = [...TECH_ITEMS, ...TECH_ITEMS]

  return (
    <section
      aria-label="Technologies Taught at SATX Academy"
      className="relative overflow-hidden border-y border-[#0066FF]/30 bg-[#061126]/80 py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#040B18] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#040B18] to-transparent" />

      <div className="animate-marquee flex items-center gap-4">
        {repeated.map((tech, idx) => (
          <div
            key={`${tech}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#0066FF]/45 bg-[#0A162B] px-4 py-2 text-xs sm:text-sm font-mono font-medium text-white shadow-[0_0_16px_-8px_rgba(0,212,255,0.4)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
            <span>{tech}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
