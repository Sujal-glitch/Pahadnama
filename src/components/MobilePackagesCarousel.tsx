import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import {
  CAB_CATEGORIES,
  STAY_TIERS,
  type CabCategoryId,
  type StayTierId,
} from '../data/fleetAndStays'
import {
  buildGroundPrescription,
  TRAVELLER_PERSONAS,
  type TravellerPersonaId,
} from '../data/groundIntelligence'
import { type SignaturePackage } from '../data/packages'
import { useShortlist } from '../hooks/useShortlist'
import { PahadnamaSeal } from './PahadnamaSeal'

interface MobilePackagesCarouselProps {
  packages: readonly SignaturePackage[]
  personaId: TravellerPersonaId
  stayTier: StayTierId
  cabId: CabCategoryId
  onPersonaChange: (next: TravellerPersonaId) => void
  onStayTierChange: (next: StayTierId) => void
  onCabIdChange: (next: CabCategoryId) => void
  onOpenPackageModal: (pkg: SignaturePackage) => void
}

export function MobilePackagesCarousel({
  packages,
  personaId,
  stayTier,
  cabId,
  onPersonaChange,
  onStayTierChange,
  onCabIdChange,
  onOpenPackageModal,
}: MobilePackagesCarouselProps) {
  const [activePkgDot, setActivePkgDot] = useState(0)
  const { savedIds, toggleSaved } = useShortlist()
  const savedSet = useMemo(() => new Set(savedIds), [savedIds])

  const activeCab = CAB_CATEGORIES.find((c) => c.id === cabId) ?? CAB_CATEGORIES[1]
  const prescription = buildGroundPrescription(personaId, stayTier, cabId)

  const handlePkgScroll = (el: HTMLDivElement) => {
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 290
    const nextIdx = Math.min(
      packages.length - 1,
      Math.max(0, Math.round(el.scrollLeft / (cardWidth + 12)))
    )
    setActivePkgDot(nextIdx)
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-forest">All-Northeast Flagship Journeys</h2>
          <p className="mt-0.5 text-xs text-forest-secondary">
            Dynamic quotes by your Pahadi Host · ₹0 due today
          </p>
        </div>
        <PahadnamaSeal size={66} />
      </div>

      {/* Apple Glass Configurator (Who's Travelling + Stay + Cab + Prescription Bar) */}
      <div className="apple-glass-light space-y-3 rounded-[16px] p-3">
        <div>
          <span className="font-mono-tag block text-[10px] font-semibold text-brass-deep uppercase">
            1. Who&apos;s Travelling?
          </span>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            {TRAVELLER_PERSONAS.map((persona) => (
              <button
                key={persona.id}
                type="button"
                aria-pressed={persona.id === personaId}
                onClick={() => onPersonaChange(persona.id)}
                className={`min-h-9 rounded-full border px-2.5 text-[11px] font-semibold ${
                  persona.id === personaId
                    ? 'border-forest bg-forest text-parchment'
                    : 'border-hairline bg-parchment text-forest-secondary'
                }`}
              >
                {persona.label}
              </button>
            ))}
          </div>
        </div>

        <div className="inline-flex w-full rounded-full border border-hairline bg-parchment-deep/75 p-1">
          {STAY_TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              aria-pressed={tier.id === stayTier}
              onClick={() => onStayTierChange(tier.id)}
              className={`min-h-9 flex-1 rounded-full text-xs font-semibold ${
                tier.id === stayTier ? 'bg-forest text-parchment' : 'text-forest-secondary'
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {CAB_CATEGORIES.map((cab) => (
            <button
              key={cab.id}
              type="button"
              aria-pressed={cab.id === cabId}
              onClick={() => onCabIdChange(cab.id)}
              className={`min-h-10 rounded-[10px] border px-2.5 py-1.5 text-left ${
                cab.id === cabId
                  ? 'border-forest bg-forest text-parchment'
                  : 'border-hairline bg-parchment text-forest'
              }`}
            >
              <span className="block text-[11px] font-semibold leading-tight">{cab.label}</span>
              <span
                className={`block truncate text-[10px] ${
                  cab.id === cabId ? 'text-[#E2B459]' : 'text-forest-secondary'
                }`}
              >
                {cab.onDemand ? 'On Demand' : cab.badge}
              </span>
            </button>
          ))}
        </div>

        <div className="rounded-[10px] border border-hairline bg-parchment/90 px-3 py-2">
          <p className="font-mono-tag text-[10px] font-semibold text-brass-deep">
            PRESCRIPTION · {prescription.summaryLine}
          </p>
          <p className="mt-0.5 text-[11px] text-forest-secondary">{activeCab.models}</p>
        </div>
      </div>

      {/* 6 All-Northeast Flagship Horizontal Peeking Carousel */}
      <div
        onScroll={(e) => handlePkgScroll(e.currentTarget)}
        className="no-scrollbar -mx-3.5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3.5 pb-1"
      >
        {packages.map((pkg) => {
          const saved = savedSet.has(pkg.id)
          return (
            <article
              key={pkg.id}
              className="w-[82vw] max-w-[304px] shrink-0 snap-start overflow-hidden rounded-[16px] border border-hairline bg-parchment"
            >
              <div className="relative h-40 w-full">
                <img
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  loading="lazy"
                  width={800}
                  height={500}
                  className="h-full w-full object-cover"
                />
                <span className="apple-glass-dark font-mono-tag absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[11px] text-parchment">
                  {pkg.durationTag}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    toggleSaved(pkg.id)
                    toast.success(saved ? 'Removed from shortlist.' : 'Saved to shortlist.')
                  }}
                  className={`absolute top-2 right-2 min-h-9 rounded-full px-3 text-[11px] font-semibold ${
                    saved ? 'bg-forest text-parchment' : 'apple-glass-light text-forest'
                  }`}
                >
                  {saved ? 'Saved' : 'Save'}
                </button>
              </div>
              <div className="p-4">
                <p className="font-mono-tag truncate text-[11px] text-brass-deep">
                  {pkg.routeHops.join(' → ')}
                </p>
                <h3 className="font-display mt-1 text-xl leading-snug text-forest">{pkg.title}</h3>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {pkg.seasonPulse && (
                    <span className="font-mono-tag rounded-full border border-hairline bg-parchment-deep/70 px-2 py-0.5 text-[10px] text-forest">
                      {pkg.seasonPulse}
                    </span>
                  )}
                  {pkg.recommendedMealPlan && (
                    <span className="font-mono-tag rounded-full border border-brass/50 px-2 py-0.5 text-[10px] font-semibold text-brass-deep">
                      {pkg.recommendedMealPlan} Fit
                    </span>
                  )}
                </div>
                <p className="mt-2 font-mono-tag text-[11px] font-semibold text-forest">
                  Dynamic Host Quote · ₹0 due today
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenPackageModal(pkg)}
                    className="min-h-11 flex-1 cursor-pointer rounded-full border border-hairline px-3 text-xs font-semibold text-forest"
                  >
                    5-Photo Split
                  </button>
                  <Link
                    to={`/atlas?region=${encodeURIComponent(pkg.region)}`}
                    className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-forest px-3 text-xs font-semibold text-parchment"
                  >
                    Customize
                  </Link>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="flex justify-center gap-1.5" aria-hidden="true">
        {packages.map((pkg, idx) => (
          <span
            key={`mdot-${pkg.id}`}
            className={`h-1.5 rounded-full transition-all duration-200 ${
              idx === activePkgDot ? 'w-5 bg-forest' : 'w-1.5 bg-hairline'
            }`}
          />
        ))}
      </div>

      {/* Mobile /journeys Hook & Guest Reels Tease */}
      <div className="rounded-[16px] bg-forest p-4 text-parchment">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tag text-[10px] text-[#E2B459]">ALL CORRIDORS &amp; REELS</span>
          <span className="font-mono-tag text-[10px] text-parchment/75">Reels Coming Soon</span>
        </div>
        <p className="font-display mt-1 text-xl text-parchment">
          Filter every Northeast &amp; Bhutan circuit inside Journeys
        </p>
        <Link
          to="/journeys"
          className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-parchment px-4 text-xs font-semibold text-forest"
        >
          Explore All Packages in /journeys →
        </Link>
      </div>
    </section>
  )
}
