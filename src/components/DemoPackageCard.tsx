import { m } from 'motion/react'
import { ChevronRouteHop } from '../assets/pahadnama-brand'
import type { SignaturePackage } from '../data/packages'

interface DemoPackageCardProps {
  pkg: SignaturePackage
  index: number
  isSaved: boolean
  shouldReduceMotion: boolean
  onToggleSave: (pkgId: string) => void
  onViewItinerary: (pkg: SignaturePackage) => void
  onCustomize: (pkg: SignaturePackage) => void
}

export function DemoPackageCard({
  pkg,
  index,
  isSaved,
  shouldReduceMotion,
  onToggleSave,
  onViewItinerary,
  onCustomize,
}: DemoPackageCardProps) {
  return (
    <m.article
      initial={shouldReduceMotion ? false : { opacity: 0, transform: 'translateY(14px)' }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.34, delay: Math.min(index * 0.04, 0.16), ease: 'easeOut' }}
      className="flex h-full flex-col overflow-hidden rounded-[8px] border border-hairline bg-parchment"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-parchment-deep">
        <img
          src={pkg.image}
          alt={pkg.imageAlt}
          loading="lazy"
          width={800}
          height={500}
          className="h-full w-full object-cover"
        />
        <span className="font-mono-tag absolute top-3 left-3 rounded bg-forest/90 px-2.5 py-1 text-xs text-parchment">
          {pkg.durationTag}
        </span>
        <button
          type="button"
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${pkg.title} from shortlist` : `Save ${pkg.title} to shortlist`}
          onClick={() => onToggleSave(pkg.id)}
          className={`absolute top-2.5 right-2.5 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border px-3 text-xs font-semibold ${
            isSaved
              ? 'border-brass bg-forest text-parchment'
              : 'border-hairline bg-parchment/95 text-forest hover:border-brass'
          }`}
        >
          {isSaved ? 'Saved' : 'Save'}
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tag text-xs text-brass-deep">
              {pkg.region} · {pkg.elevationTag}
            </span>
            <span className="font-mono-tag text-xs text-forest-secondary">
              {pkg.tripContextTag}
            </span>
          </div>

          <h3 className="font-display mt-2 text-2xl leading-snug font-normal text-forest">
            {pkg.title}
          </h3>

          <div className="mt-2.5 flex flex-wrap items-center gap-1 font-mono-tag text-xs text-forest-secondary">
            {pkg.routeHops.map((hop, hopIndex) => (
              <span key={`${pkg.id}-${hop}`} className="inline-flex items-center gap-1">
                <span>{hop}</span>
                {hopIndex < pkg.routeHops.length - 1 && <ChevronRouteHop size={13} />}
              </span>
            ))}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-forest-secondary">{pkg.hook}</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3.5">
          <button
            type="button"
            onClick={() => onViewItinerary(pkg)}
            className="min-h-11 cursor-pointer rounded-full border border-hairline bg-parchment px-4 py-2 text-xs font-semibold text-forest hover:border-brass"
          >
            View Itinerary
          </button>
          <button
            type="button"
            onClick={() => onCustomize(pkg)}
            className="min-h-11 cursor-pointer rounded-full bg-forest px-4 py-2 text-xs font-semibold text-parchment hover:opacity-90"
          >
            Customize in Atlas
          </button>
        </div>
      </div>
    </m.article>
  )
}
