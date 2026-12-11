import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import type { GatewayId, PackageTypeId } from '../data/builderRoutes'
import {
  CAB_CATEGORIES,
  STAY_TIERS,
  type CabCategoryId,
  type StayTierId,
} from '../data/fleetAndStays'
import {
  TRAVELLER_PERSONAS,
  type TravellerPersonaId,
} from '../data/groundIntelligence'
import { SIGNATURE_PACKAGES, type SignaturePackage } from '../data/packages'
import { useShortlist } from '../hooks/useShortlist'
import { PahadnamaSeal } from './PahadnamaSeal'
import { SignatureConfigurator } from './SignatureConfigurator'

interface SignaturePackagesSectionProps {
  personaId: TravellerPersonaId
  stayTier: StayTierId
  cabId: CabCategoryId
  onPersonaChange: (next: TravellerPersonaId) => void
  onStayTierChange: (next: StayTierId) => void
  onCabIdChange: (next: CabCategoryId) => void
  onCustomizePackage: (
    gatewayId: GatewayId,
    stopIds: readonly string[],
    packageType?: PackageTypeId
  ) => void
  onSelectPackage: (pkg: SignaturePackage) => void
}

const COMMUNITY_REEL_TEASERS = [
  {
    id: 'reel-1',
    family: 'The Sharma Pahadnama',
    place: 'North Sikkim · 11,693 ft',
    image: '/images/circuits/yumthang-valley.webp',
  },
  {
    id: 'reel-2',
    family: 'The Banerjee Pahadnama',
    place: 'Meghalaya Root Bridges',
    image: '/images/regions/region-meghalaya.webp',
  },
  {
    id: 'reel-3',
    family: 'The Kulkarni Pahadnama',
    place: 'Paro Taktsang · Bhutan',
    image: '/images/regions/region-bhutan.webp',
  },
] as const

export function SignaturePackagesSection({
  personaId,
  stayTier,
  cabId,
  onPersonaChange,
  onStayTierChange,
  onCabIdChange,
  onCustomizePackage,
  onSelectPackage,
}: SignaturePackagesSectionProps) {
  const { savedIds, toggleSaved } = useShortlist()
  const savedSet = useMemo(() => new Set(savedIds), [savedIds])

  const heroPackages = useMemo(
    () => SIGNATURE_PACKAGES.filter((p) => p.homepageFeatured),
    []
  )

  const activePersona = TRAVELLER_PERSONAS.find((p) => p.id === personaId) ?? TRAVELLER_PERSONAS[1]
  const activeTier = STAY_TIERS.find((t) => t.id === stayTier) ?? STAY_TIERS[1]
  const activeCab = CAB_CATEGORIES.find((c) => c.id === cabId) ?? CAB_CATEGORIES[1]

  const handleToggleSave = (pkgId: string) => {
    const alreadySaved = savedSet.has(pkgId)
    toggleSaved(pkgId)
    toast.success(alreadySaved ? 'Removed from shortlist.' : 'Saved to shortlist.')
  }

  return (
    <section
      id="signature-packages"
      aria-labelledby="signature-packages-heading"
      className="border-t border-hairline bg-parchment py-20 text-forest md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2
              id="signature-packages-heading"
              className="font-display text-[clamp(2.2rem,4.6vw,3.7rem)] leading-[1.03] font-normal tracking-[-0.02em] text-forest"
            >
              All-Northeast Flagship Journeys
            </h2>
            <p className="mt-3 text-base leading-relaxed text-forest-secondary">
              Pick who is travelling, stay comfort, and cab class—every seasonal quote is matched live by your Pahadi Host with ₹0 due today.
            </p>
          </div>
          <PahadnamaSeal size={108} />
        </div>

        <SignatureConfigurator
          personaId={personaId}
          stayTier={stayTier}
          cabId={cabId}
          onPersonaChange={onPersonaChange}
          onStayTierChange={onStayTierChange}
          onCabIdChange={onCabIdChange}
        />

        {/* 6 All-Northeast Flagship Package Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {heroPackages.map((pkg) => {
            const isSaved = savedSet.has(pkg.id)
            return (
              <article
                key={pkg.id}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-hairline bg-parchment shadow-[0_14px_34px_-20px_rgba(17,50,27,0.22)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-parchment-deep">
                  <img
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    loading="lazy"
                    width={800}
                    height={500}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="apple-glass-dark font-mono-tag absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-medium text-parchment">
                    {pkg.durationTag}
                  </span>
                  <button
                    type="button"
                    aria-pressed={isSaved}
                    onClick={() => handleToggleSave(pkg.id)}
                    className={`absolute top-3 right-3 inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold transition-colors ${
                      isSaved
                        ? 'bg-forest text-parchment'
                        : 'apple-glass-light text-forest hover:border-brass'
                    }`}
                  >
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono-tag text-xs text-brass-deep">
                      {pkg.routeHops.join(' → ')}
                    </p>
                    <h3 className="font-display mt-2 text-2xl leading-snug font-normal text-forest">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-forest-secondary">{pkg.hook}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {pkg.seasonPulse && (
                        <span className="font-mono-tag rounded-full border border-hairline bg-parchment-deep/75 px-2.5 py-0.5 text-[10px] font-medium text-forest">
                          {pkg.seasonPulse}
                        </span>
                      )}
                      {pkg.recommendedMealPlan && (
                        <span className="font-mono-tag rounded-full border border-brass/50 bg-parchment px-2.5 py-0.5 text-[10px] font-semibold text-brass-deep">
                          {pkg.recommendedMealPlan} Meal Fit
                        </span>
                      )}
                    </div>

                    <div className="mt-3.5 rounded-[12px] border border-hairline bg-parchment-deep/55 px-3.5 py-2.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono-tag text-xs font-semibold text-forest">
                          Dynamic Date-Matched Quote
                        </span>
                        <span className="font-mono-tag text-[10px] text-brass-deep">
                          ₹0 due today
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-forest-secondary">
                        {activePersona.label} · {activeTier.label} · {activeCab.label}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg)}
                      className="min-h-11 flex-1 cursor-pointer rounded-full border border-hairline bg-parchment px-4 py-2 text-xs font-semibold text-forest transition-colors hover:border-brass"
                    >
                      5-Photo Split
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onCustomizePackage(
                          pkg.builderGatewayId,
                          pkg.builderNodeIds,
                          pkg.packageTypes[0]
                        )
                      }
                      className="min-h-11 flex-1 cursor-pointer rounded-full bg-forest px-4 py-2 text-xs font-semibold text-parchment transition-opacity hover:opacity-90"
                    >
                      Customize
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Clean Hook Banner to /journeys + Guest Community Reels (Coming Soon) Teaser */}
        <div className="mt-10 grid grid-cols-1 gap-6 rounded-[22px] border border-brass/35 bg-forest p-6 text-parchment sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-6">
            <span className="font-mono-tag inline-block rounded-full border border-brass/70 bg-forest-secondary/80 px-3 py-1 text-[11px] text-[#E2B459]">
              EXPLORE ALL CORRIDORS &amp; COMMUNITY
            </span>
            <h3 className="font-display text-3xl leading-tight font-normal text-parchment sm:text-4xl">
              Explore Every Corridor Across Northeast &amp; Bhutan
            </h3>
            <p className="max-w-[50ch] text-sm leading-relaxed text-parchment/85">
              Filter every circuit by state, travel month, cab class, and group pace inside Journeys—or preview our Chronicles community reels.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/journeys"
                className="inline-flex min-h-12 items-center rounded-full bg-parchment px-6 py-3 text-sm font-semibold text-forest transition-opacity hover:opacity-92"
              >
                Explore All Packages in /journeys →
              </Link>
              <Link
                to="/atlas"
                className="apple-glass-dark inline-flex min-h-12 items-center rounded-full px-5 py-3 text-sm font-semibold text-parchment hover:border-brass"
              >
                Open Interactive Atlas
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center justify-between gap-2 pb-2.5">
              <span className="font-mono-tag text-xs text-[#E2B459]">
                GUEST PAHADNAMA REELS
              </span>
              <span className="font-mono-tag rounded-full border border-parchment/25 px-2.5 py-0.5 text-[10px] text-parchment/85">
                Coming Soon
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {COMMUNITY_REEL_TEASERS.map((reel) => (
                <Link
                  key={reel.id}
                  to="/chronicles"
                  className="group relative aspect-[9/14] overflow-hidden rounded-[14px] border border-parchment/20 bg-forest-secondary"
                >
                  <img
                    src={reel.image}
                    alt={`${reel.family} at ${reel.place}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(10, 26, 15, 0.92) 8%, transparent 55%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5">
                    <p className="font-display text-sm leading-tight text-parchment">
                      {reel.family}
                    </p>
                    <p className="font-mono-tag mt-0.5 truncate text-[10px] text-[#E2B459]">
                      {reel.place}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
