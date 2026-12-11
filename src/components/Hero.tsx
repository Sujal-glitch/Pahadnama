import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useRef, type PointerEvent } from 'react'
import { BRAND, type SeasonId, type SeasonMood } from '../data/siteConfig'
import { useIsFinePointer } from '../hooks/useIsFinePointer'
import { SeasonSwitcher } from './SeasonSwitcher'

interface HeroProps {
  season: SeasonMood
  isPendingSeason: boolean
  onSelectSeason: (season: SeasonId) => void
  onOpenQuickPlanner: () => void
  onOpenScheduleCall: () => void
}

export function Hero({
  season,
  isPendingSeason,
  onSelectSeason,
  onOpenQuickPlanner,
  onOpenScheduleCall,
}: HeroProps) {
  const heroRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const isFinePointer = useIsFinePointer()
  const enableFinePointerMotion = isFinePointer && !shouldReduceMotion

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 })

  const ctaX = useMotionValue(0)
  const ctaY = useMotionValue(0)
  const smoothCtaX = useSpring(ctaX, { stiffness: 260, damping: 20 })
  const smoothCtaY = useSpring(ctaY, { stiffness: 260, damping: 20 })

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const scrollImageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  const handleHeroPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!enableFinePointerMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const normX = (event.clientX - rect.left) / rect.width - 0.5
    const normY = (event.clientY - rect.top) / rect.height - 0.5
    pointerX.set(normX * -18)
    pointerY.set(normY * -12)
  }

  const resetHeroPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const handleCtaPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!enableFinePointerMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const offsetX = event.clientX - (rect.left + rect.width / 2)
    const offsetY = event.clientY - (rect.top + rect.height / 2)
    ctaX.set(offsetX * 0.22)
    ctaY.set(offsetY * 0.22)
  }

  const resetCtaPointer = () => {
    ctaX.set(0)
    ctaY.set(0)
  }

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      onPointerMove={enableFinePointerMotion ? handleHeroPointerMove : undefined}
      onPointerLeave={enableFinePointerMotion ? resetHeroPointer : undefined}
      className="relative -mt-16 flex min-h-[92dvh] flex-col justify-end overflow-hidden bg-forest pt-28 text-parchment"
    >
      <m.div
        style={enableFinePointerMotion ? { x: smoothX, y: smoothY } : undefined}
        className="pointer-events-none absolute -inset-4"
      >
        <m.img
          src={BRAND.assets.heroKanchenjunga}
          alt="First dawn sunlight across the Kanchenjunga ridge above misty Darjeeling and Sikkim mountain slopes"
          fetchPriority="high"
          loading="eager"
          decoding="sync"
          width={1600}
          height={900}
          style={enableFinePointerMotion ? { y: scrollImageY } : undefined}
          className="h-full w-full scale-[1.03] object-cover object-center"
        />
      </m.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, var(--color-forest) 0%, var(--season-hero-scrim) 54%, rgba(17, 50, 27, 0.22) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-forest/80 via-forest/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle at 75% 24%, var(--season-hero-tint), transparent 62%)',
          opacity: isPendingSeason ? 0.72 : 1,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-12 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div className="max-w-3xl">
          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.5rem,5.8vw,5rem)] leading-[1.02] font-normal tracking-[-0.02em] text-parchment"
          >
            The mountains, hosted by locals who know every bend.
          </h1>

          <p className="editorial-measure mt-4 max-w-[58ch] text-base leading-relaxed text-parchment/95 sm:text-lg">
            Rooted in Darjeeling &amp; Sikkim—commanding direct ground ops across Meghalaya, Bhutan, Arunachal, Assam, and the Eastern Himalayas with zero middlemen.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <m.button
              type="button"
              onClick={onOpenQuickPlanner}
              onPointerMove={enableFinePointerMotion ? handleCtaPointerMove : undefined}
              onPointerLeave={enableFinePointerMotion ? resetCtaPointer : undefined}
              style={enableFinePointerMotion ? { x: smoothCtaX, y: smoothCtaY } : undefined}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-parchment px-6 py-3 text-sm font-semibold text-forest transition-opacity duration-150 hover:opacity-92"
            >
              <span>Build Custom Package</span>
            </m.button>

            <button
              type="button"
              onClick={onOpenScheduleCall}
              className="apple-glass-dark inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-parchment transition-colors duration-150 hover:border-brass"
            >
              <span>Schedule a Call · Pahadi Host</span>
            </button>
          </div>
        </div>

        <SeasonSwitcher
          activeSeason={season}
          isPending={isPendingSeason}
          onSelectSeason={onSelectSeason}
        />
      </div>
    </section>
  )
}
