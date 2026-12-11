import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { type PointerEvent, type RefObject } from 'react'
import { BRAND } from '../data/siteConfig'
import { useIsFinePointer } from '../hooks/useIsFinePointer'

interface ArrivalBookVisualProps {
  bookSectionRef: RefObject<HTMLDivElement | null>
  folioTitle: string
  isPeekOpen: boolean
  onTogglePeek: () => void
  onOpenPeek: () => void
  onClosePeek: () => void
}

export function ArrivalBookVisual({
  bookSectionRef,
  folioTitle,
  isPeekOpen,
  onTogglePeek,
  onOpenPeek,
  onClosePeek,
}: ArrivalBookVisualProps) {
  const shouldReduceMotion = useReducedMotion()
  const isFinePointer = useIsFinePointer()
  const enablePointerTilt = isFinePointer && !shouldReduceMotion

  const { scrollYProgress } = useScroll({
    target: bookSectionRef,
    offset: ['start end', 'end start'],
  })
  const scrollTiltY = useTransform(scrollYProgress, [0, 0.5, 1], [-8, 0, 8])
  const scrollTiltX = useTransform(scrollYProgress, [0, 0.5, 1], [4, 0, -4])

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const smoothTiltX = useSpring(tiltX, { stiffness: 210, damping: 24 })
  const smoothTiltY = useSpring(tiltY, { stiffness: 210, damping: 24 })

  const combinedRotateX = useTransform(() =>
    shouldReduceMotion ? 0 : scrollTiltX.get() + (enablePointerTilt ? smoothTiltX.get() : 0)
  )
  const combinedRotateY = useTransform(() =>
    shouldReduceMotion ? 0 : scrollTiltY.get() + (enablePointerTilt ? smoothTiltY.get() : 0)
  )

  const handleBookPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enablePointerTilt || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    tiltY.set(px * 12)
    tiltX.set(py * -9)
  }

  const resetBookPointer = () => {
    tiltX.set(0)
    tiltY.set(0)
    onClosePeek()
  }

  return (
    <div
      onPointerMove={enablePointerTilt ? handleBookPointerMove : undefined}
      onPointerEnter={enablePointerTilt ? onOpenPeek : undefined}
      onPointerLeave={enablePointerTilt ? resetBookPointer : undefined}
      className="flex justify-center py-4 lg:col-span-6"
      style={{ perspective: 1100 }}
    >
      <m.div
        style={{
          rotateX: combinedRotateX,
          rotateY: combinedRotateY,
          transformStyle: 'preserve-3d',
          boxShadow: 'var(--shadow-book)',
        }}
        className="relative flex min-h-[420px] w-full max-w-[325px] rounded-r-[10px] rounded-l-sm bg-[#FAF6EE]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 -right-2 bottom-2 w-2 rounded-r-sm border-y border-r border-hairline bg-parchment-deep"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 -right-3 bottom-3 w-1 rounded-r-sm border-y border-r border-hairline bg-parchment"
        />

        {/* Inside Page Preview */}
        <div className="flex flex-1 flex-col justify-between rounded-r-[10px] border border-hairline bg-parchment p-6 pl-9 text-forest">
          <div>
            <p className="font-mono-tag text-xs text-brass-deep">Keepsake Edition</p>
            <h4 className="font-display mt-2 text-2xl text-forest">{folioTitle}</h4>
            <p className="mt-3 text-xs leading-relaxed text-forest-secondary">
              Your day-by-day mountain drives, ridge viewpoints, and curated trail memories bound in one digital chronicle.
            </p>
          </div>
          <div className="border-t border-hairline pt-3">
            <p className="font-mono-tag text-xs text-forest">Plan · Photos · Moments</p>
          </div>
        </div>

        {/* 3D Cloth-Bound Cover */}
        <m.button
          type="button"
          aria-label={isPeekOpen ? `Close ${folioTitle} cover preview` : `Peek inside ${folioTitle}`}
          animate={{
            transform: isPeekOpen
              ? shouldReduceMotion
                ? 'rotateY(-14deg)'
                : 'rotateY(-36deg)'
              : 'rotateY(0deg)',
          }}
          transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
          onClick={onTogglePeek}
          className="absolute inset-0 flex cursor-pointer overflow-hidden rounded-r-[10px] rounded-l-sm border border-brass/75 bg-forest text-left text-parchment"
        >
          <div
            aria-hidden="true"
            className="w-6 shrink-0 border-r border-brass/60 bg-forest-secondary shadow-[inset_-3px_0_6px_rgba(17,50,27,0.28)]"
          />

          <div
            aria-hidden="true"
            className="foil-shimmer-band pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-transparent via-[#E2B459]/30 to-transparent"
          />

          <div className="relative flex flex-1 flex-col justify-between p-4">
            <div className="flex flex-1 flex-col items-center justify-between rounded-sm border border-brass/65 px-4 py-6 text-center">
              <span className="font-mono-tag text-xs text-[#E2B459]">Pahadnama E-Book</span>

              <div className="my-auto flex flex-col items-center py-4">
                <img
                  src={BRAND.assets.crestLightTransparent}
                  alt="Pahadnama gold mountain crest"
                  width={140}
                  height={73}
                  loading="lazy"
                  className="h-14 w-auto object-contain"
                />

                <AnimatePresence mode="wait" initial={false}>
                  <m.p
                    key={folioTitle}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, transform: 'translateY(6px)' }
                    }
                    animate={{ opacity: 1, transform: 'translateY(0px)' }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, transform: 'translateY(-6px)' }
                    }
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="font-display mt-5 text-3xl leading-[1.08] font-normal text-[#E2B459]"
                  >
                    {folioTitle}
                  </m.p>
                </AnimatePresence>

                <span className="mt-4 h-px w-14 bg-brass/70" aria-hidden="true" />
              </div>

              <div className="w-full border-t border-brass/40 pt-3">
                <p className="text-xs font-medium text-parchment/90">
                  Hosted by Locals · Crafted for the Mountains
                </p>
              </div>
            </div>
          </div>
        </m.button>
      </m.div>
    </div>
  )
}
