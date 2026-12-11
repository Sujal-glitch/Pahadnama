import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import type { SeasonId } from '../data/siteConfig'

interface SeasonAtmosphereProps {
  seasonId: SeasonId
}

interface Particle {
  x: number
  y: number
  size: number
  speedY: number
  speedX: number
  phase: number
  rotation: number
  spin: number
  opacity: number
}

const PARTICLE_COUNTS: Record<SeasonId, number> = {
  autumn: 10,
  winter: 30,
  spring: 18,
}

export function SeasonAtmosphere({ seasonId }: SeasonAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) return
    const nav = navigator as Navigator & {
      deviceMemory?: number
      connection?: { saveData?: boolean }
    }
    if (
      nav.connection?.saveData ||
      (nav.deviceMemory !== undefined && nav.deviceMemory < 4) ||
      (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 4)
    ) {
      return
    }
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    // Cap DPR at 1 to keep canvas raster cost low on high-DPI displays
    const dpr = 1

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const baseCount = PARTICLE_COUNTS[seasonId]
    const count = width < 640 ? Math.max(6, Math.round(baseCount * 0.6)) : baseCount

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size:
        seasonId === 'winter'
          ? 1.8 + Math.random() * 2.6
          : seasonId === 'spring'
            ? 3.2 + Math.random() * 2.6
            : 2.8 + Math.random() * 2.4,
      speedY:
        seasonId === 'winter'
          ? 0.45 + Math.random() * 0.75
          : 0.32 + Math.random() * 0.48,
      speedX: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.015,
      opacity:
        seasonId === 'winter'
          ? 0.45 + Math.random() * 0.4
          : 0.35 + Math.random() * 0.35,
    }))

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = 0
        return
      }

      const dt = Math.min((now - lastTime) / 16.67, 2.5)
      lastTime = now
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.phase += 0.018 * dt
        p.y += p.speedY * dt
        p.x += (p.speedX + Math.sin(p.phase) * 0.28) * dt
        p.rotation += p.spin * dt

        if (p.y > height + 12) {
          p.y = -12
          p.x = Math.random() * width
        }
        if (p.x > width + 14) p.x = -14
        if (p.x < -14) p.x = width + 14

        if (seasonId === 'winter') {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`
          ctx.fill()
        } else if (seasonId === 'spring') {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rotation)
          ctx.beginPath()
          ctx.ellipse(0, 0, p.size * 1.15, p.size * 0.6, 0, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(216, 124, 138, ${p.opacity})`
          ctx.fill()
          ctx.restore()
        } else {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rotation)
          ctx.beginPath()
          ctx.ellipse(0, 0, p.size * 1.25, p.size * 0.52, 0, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(184, 134, 45, ${p.opacity})`
          ctx.fill()
          ctx.restore()
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
      } else if (!rafId) {
        lastTime = performance.now()
        rafId = window.requestAnimationFrame(tick)
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    if (!document.hidden) {
      rafId = window.requestAnimationFrame(tick)
    }

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [seasonId, shouldReduceMotion])

  if (shouldReduceMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  )
}
