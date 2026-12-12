import { useEffect, useRef } from 'react'

interface Drop {
  x: number
  y: number
  len: number
  speed: number
  opacity: number
  width: number
  isCyan: boolean
}

export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    let animId = 0
    let width = window.innerWidth
    let height = window.innerHeight

    const createDrop = (randomY = false): Drop => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -40 - Math.random() * 140,
      len: 16 + Math.random() * 34,
      speed: 2.2 + Math.random() * 2.8,
      opacity: 0.06 + Math.random() * 0.14,
      width: 0.7 + Math.random() * 0.7,
      isCyan: Math.random() > 0.45,
    })

    let drops: Drop[] = []

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const targetCount = Math.min(58, Math.max(26, Math.floor(width / 26)))
      if (drops.length === 0) {
        drops = Array.from({ length: targetCount }, () => createDrop(true))
      } else if (drops.length < targetCount) {
        while (drops.length < targetCount) drops.push(createDrop(true))
      } else if (drops.length > targetCount) {
        drops = drops.slice(0, targetCount)
      }
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < drops.length; i++) {
        const d = drops[i]
        d.y += d.speed
        d.x -= d.speed * 0.08 // subtle diagonal drift

        if (d.y - d.len > height || d.x < -20) {
          drops[i] = createDrop(false)
          continue
        }

        const grad = ctx.createLinearGradient(d.x, d.y - d.len, d.x - d.len * 0.08, d.y)
        if (d.isCyan) {
          grad.addColorStop(0, 'rgba(0, 212, 255, 0)')
          grad.addColorStop(1, `rgba(0, 212, 255, ${d.opacity})`)
        } else {
          grad.addColorStop(0, 'rgba(0, 102, 255, 0)')
          grad.addColorStop(1, `rgba(96, 165, 250, ${d.opacity})`)
        }

        ctx.strokeStyle = grad
        ctx.lineWidth = d.width
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(d.x, d.y - d.len)
        ctx.lineTo(d.x - d.len * 0.08, d.y)
        ctx.stroke()
      }

      animId = requestAnimationFrame(draw)
    }

    animId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Light dim drifting fog layers */}
      <div className="fog-layer-one absolute -top-1/4 -left-1/4 h-[75vh] w-[75vw] rounded-full bg-[#0066FF]/[0.07] blur-[140px]" />
      <div className="fog-layer-two absolute top-1/3 -right-1/4 h-[70vh] w-[70vw] rounded-full bg-[#00D4FF]/[0.05] blur-[150px]" />
      <div className="fog-layer-one absolute -bottom-1/4 left-1/4 h-[60vh] w-[65vw] rounded-full bg-[#062356]/[0.22] blur-[140px]" />

      {/* Soft dim falling raindrop canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
