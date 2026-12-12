import { useState } from 'react'
import { SITE_CONFIG } from '../data/siteConfig'

interface BrandLogoProps {
  className?: string
  imgClassName?: string
  showAcademyText?: boolean
}

export function BrandLogo({
  className = '',
  imgClassName = 'h-11 sm:h-12 w-auto object-contain',
  showAcademyText = true,
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      {!imgFailed ? (
        <img
          src={SITE_CONFIG.logoPath}
          alt="SATX Academy Official Logo"
          className={`${imgClassName} drop-shadow-[0_2px_14px_rgba(0,212,255,0.28)]`}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div
          className="inline-flex items-center gap-2.5 rounded-xl border border-[#0066FF]/60 bg-[#0A162B] px-3 py-1.5"
          aria-label="SATX Academy"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF] shadow-[0_0_10px_#00D4FF]" />
          <span className="font-display font-bold tracking-tight text-white text-base sm:text-lg">
            SATX <span className="text-[#00D4FF]">ACADEMY</span>
          </span>
        </div>
      )}

      {showAcademyText && (
        <div className="hidden sm:flex flex-col leading-none border-l border-[#0066FF]/45 pl-3">
          <span className="font-display text-sm font-extrabold tracking-wider text-white">
            SATX <span className="text-[#00D4FF]">ACADEMY</span>
          </span>
          <span className="mt-1 font-mono text-[10px] tracking-widest uppercase text-[#A3B8D7]">
            Learn. Build. Grow.
          </span>
        </div>
      )}
    </div>
  )
}
