import { m, useReducedMotion } from 'motion/react'
import { useRef, type CSSProperties, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { BRAND } from '../data/siteConfig'
import { useIsFinePointer } from '../hooks/useIsFinePointer'
import { TrioInteractiveStage } from './TrioInteractiveStage'

export function QuestTeaserBand() {
  const bandRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const isFinePointer = useIsFinePointer()
  const enableSpotlight = isFinePointer && !shouldReduceMotion

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!enableSpotlight || !bandRef.current || event.pointerType !== 'mouse') return
    const rect = bandRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    bandRef.current.style.setProperty('--spot-x', `${x}px`)
    bandRef.current.style.setProperty('--spot-y', `${y}px`)
  }

  return (
    <section
      ref={bandRef}
      id="quest-teaser"
      aria-labelledby="quest-teaser-heading"
      onPointerMove={enableSpotlight ? handlePointerMove : undefined}
      className="relative overflow-hidden border-t border-brass/35 bg-forest pt-20 pb-10 text-parchment sm:pt-24 sm:pb-14"
      style={
        {
          '--spot-x': '50%',
          '--spot-y': '45%',
        } as CSSProperties
      }
    >
      {/* Subtle cursor-reactive brass/emerald spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(460px circle at var(--spot-x) var(--spot-y), rgba(184, 134, 45, 0.22), rgba(31, 78, 61, 0.14) 45%, transparent 72%)',
        }}
      />

      <m.div
        initial={shouldReduceMotion ? false : { opacity: 0, transform: 'translateY(18px)' }}
        whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
      >
        <div className="mb-4 flex justify-center">
          <img
            src={BRAND.assets.crestLightTransparent}
            alt="Pahadnama crest"
            width={100}
            height={52}
            loading="lazy"
            className="h-12 w-auto object-contain"
          />
        </div>

        <h2
          id="quest-teaser-heading"
          className="font-display text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.06] font-normal text-parchment"
        >
          Pahadnama: Chronicles of the Mountain
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-parchment/90 sm:text-lg">
          Meet Tara, Chacha, and our Pahadi Host in our animated mountain series, and unlock <code>QUEST-...</code> trip credits.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/chronicles"
            className="inline-flex min-h-12 items-center rounded-full bg-parchment px-6 py-3 text-sm font-semibold text-forest transition-opacity duration-150 hover:opacity-92"
          >
            Meet the Trio in Chronicles →
          </Link>
          <Link
            to="/quest"
            className="inline-flex min-h-12 items-center rounded-full border border-brass/75 bg-forest-secondary/70 px-6 py-3 text-sm font-semibold text-parchment transition-colors duration-150 hover:border-parchment"
          >
            Enter Pahadnama Quest Hub
          </Link>
        </div>

        {/* Interactive Custom SVG Trio Stage (Tara · Chacha · Pahadi Host) */}
        <div className="mt-10">
          <TrioInteractiveStage />
        </div>
      </m.div>
    </section>
  )
}
