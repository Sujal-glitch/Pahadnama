import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ADVISORIES } from '../data/advisories'
import type { CabCategoryId, StayTierId } from '../data/fleetAndStays'
import type { TravellerPersonaId } from '../data/groundIntelligence'
import { SIGNATURE_PACKAGES, type SignaturePackage } from '../data/packages'
import { BRAND, SEASONS, type SeasonId, type SeasonMood } from '../data/siteConfig'
import { MobileAppHomeExtraSections } from './MobileAppHomeExtraSections'
import { MobileAppBottomDock, MobileAppTopBar } from './MobileAppNavDock'
import { MobilePackagesCarousel } from './MobilePackagesCarousel'

interface MobileAppHomeViewProps {
  season: SeasonMood
  surname: string
  personaId: TravellerPersonaId
  stayTier: StayTierId
  cabId: CabCategoryId
  onSurnameChange: (next: string) => void
  onPersonaChange: (next: TravellerPersonaId) => void
  onStayTierChange: (next: StayTierId) => void
  onCabIdChange: (next: CabCategoryId) => void
  onSelectSeason: (season: SeasonId) => void
  onOpenQuickPlanner: () => void
  onOpenScheduleCall: () => void
  onOpenPackageModal: (pkg: SignaturePackage) => void
}

const LIVE_ALERTS = ADVISORIES.slice(0, 7)

const MOBILE_PERSONA_CHIPS: readonly { label: string; pkgId: string }[] = [
  { label: 'North Sikkim Snow', pkgId: 'pkg-sikkim-north' },
  { label: 'Meghalaya & Dawki', pkgId: 'pkg-meghalaya-living' },
  { label: 'Kaziranga + Falls', pkgId: 'pkg-meghalaya-kaziranga' },
  { label: 'Bhutan Overland', pkgId: 'pkg-bhutan-valleys' },
  { label: 'Tawang & Sela', pkgId: 'pkg-arunachal-tawang' },
  { label: 'Trip with Parents', pkgId: 'pkg-darjeeling-gangtok-classic' },
] as const

export function MobileAppHomeView({
  season,
  surname,
  personaId,
  stayTier,
  cabId,
  onSurnameChange,
  onPersonaChange,
  onStayTierChange,
  onCabIdChange,
  onSelectSeason,
  onOpenQuickPlanner,
  onOpenScheduleCall,
  onOpenPackageModal,
}: MobileAppHomeViewProps) {
  const navigate = useNavigate()
  const [tickerPaused, setTickerPaused] = useState(false)
  const [mobileSearch, setMobileSearch] = useState('')

  const handleMobileSearchSubmit = (event: FormEvent) => {
    event.preventDefault()
    const clean = mobileSearch.trim()
    if (!clean) {
      onOpenQuickPlanner()
      return
    }
    void navigate(`/journeys?q=${encodeURIComponent(clean)}`)
  }

  const heroPackages = useMemo(
    () => SIGNATURE_PACKAGES.filter((p) => p.homepageFeatured),
    []
  )

  return (
    <div className="min-h-dvh bg-parchment pb-24 text-forest">
      <MobileAppTopBar />

      <main id="main-content" className="space-y-7 px-3.5 pt-3">
        {/* Band 1: Cinema Hero + Slim Frosted Advisory Ribbon */}
        <section
          aria-labelledby="mobile-hero-heading"
          className="relative overflow-hidden rounded-[20px] bg-forest text-parchment shadow-[0_18px_40px_-20px_rgba(17,50,27,0.45)]"
        >
          <div className="relative h-64 w-full">
            <img
              src={BRAND.assets.heroKanchenjunga}
              alt="Kanchenjunga dawn ridge over Darjeeling and Sikkim"
              fetchPriority="high"
              loading="eager"
              width={1600}
              height={900}
              className="h-full w-full object-cover object-center opacity-90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, var(--color-forest) 8%, rgba(17, 50, 27, 0.55) 62%, rgba(17, 50, 27, 0.2) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 -mt-20 space-y-3.5 px-4 pb-5">
            <div className="flex flex-wrap gap-1.5">
              {SEASONS.map((s) => {
                const active = s.id === season.id
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectSeason(s.id)}
                    className={`min-h-10 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-150 ${
                      active
                        ? 'bg-parchment text-forest'
                        : 'apple-glass-dark text-parchment'
                    }`}
                  >
                    {s.label}
                  </button>
                )
              })}
            </div>

            <h1 id="mobile-hero-heading" className="font-display text-[2rem] leading-[1.04] font-normal text-parchment">
              The mountains, hosted by locals who know every bend.
            </h1>
            <p className="text-xs leading-relaxed text-parchment/90">
              Rooted in Darjeeling &amp; Sikkim—commanding direct ground ops across Meghalaya, Bhutan, Arunachal, and Assam.
            </p>

            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onClick={onOpenQuickPlanner}
                className="min-h-11 w-full cursor-pointer rounded-full bg-parchment px-4 py-2.5 text-xs font-semibold text-forest"
              >
                Build Custom Package
              </button>
              <button
                type="button"
                onClick={onOpenScheduleCall}
                className="apple-glass-dark min-h-11 w-full cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold text-parchment"
              >
                Schedule a Call · Pahadi Host
              </button>
            </div>
          </div>
        </section>

        {/* Slim Live Road & Permit Advisory Ribbon */}
        <section
          aria-label="Live road permits advisory"
          className="advisory-marquee apple-glass-light flex items-center gap-2 rounded-full px-3 py-1.5"
          data-paused={tickerPaused}
        >
          <span className="size-2 shrink-0 rounded-full bg-brass" aria-hidden="true" />
          <div
            className="min-w-0 flex-1 overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            }}
          >
            <div className="advisory-marquee-track">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  aria-hidden={dupIdx === 1}
                  className={`flex shrink-0 items-center gap-6 pr-6 text-[11px] font-medium text-forest ${
                    dupIdx === 1 ? 'advisory-marquee-duplicate' : ''
                  }`}
                >
                  {LIVE_ALERTS.map((alert) => (
                    <span key={`${dupIdx}-${alert}`} className="whitespace-nowrap">
                      {alert}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTickerPaused((prev) => !prev)}
            className="min-h-8 shrink-0 rounded-full border border-hairline bg-parchment px-2.5 text-[10px] font-semibold text-forest-secondary"
          >
            {tickerPaused ? 'Go' : 'Pause'}
          </button>
        </section>

        {/* Mobile Thrillophilia-Style Quick Corridor Search + Persona Chips */}
        <section aria-label="Search Northeast corridors" className="space-y-3 rounded-[18px] border border-hairline bg-parchment-deep/45 p-3.5">
          <p className="font-mono-tag text-[10px] font-semibold text-brass-deep">
            SIX CORRIDORS · ONE OWNED GROUND NETWORK
          </p>
          <form onSubmit={handleMobileSearchSubmit} className="flex gap-2">
            <label htmlFor="mobile-corridor-search" className="sr-only">
              Search Northeast corridors
            </label>
            <input
              id="mobile-corridor-search"
              type="search"
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
              placeholder="Meghalaya, North Sikkim, Bhutan, Tawang..."
              className="min-h-11 min-w-0 flex-1 rounded-full border border-hairline bg-parchment px-4 text-xs text-forest placeholder:text-forest-secondary/65 focus:border-brass focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-11 shrink-0 rounded-full bg-forest px-4 text-xs font-semibold text-parchment"
            >
              Go →
            </button>
          </form>
          <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
            {MOBILE_PERSONA_CHIPS.map((chip) => (
              <button
                key={chip.pkgId}
                type="button"
                onClick={() => {
                  const match = SIGNATURE_PACKAGES.find((p) => p.id === chip.pkgId)
                  if (match) onOpenPackageModal(match)
                }}
                className="min-h-9 shrink-0 rounded-full border border-hairline bg-parchment px-3 py-1 text-[11px] font-medium text-forest"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </section>

        {/* Band 2: All-Northeast Flagship Journeys */}
        <MobilePackagesCarousel
          packages={heroPackages}
          personaId={personaId}
          stayTier={stayTier}
          cabId={cabId}
          onPersonaChange={onPersonaChange}
          onStayTierChange={onStayTierChange}
          onCabIdChange={onCabIdChange}
          onOpenPackageModal={onOpenPackageModal}
        />

        <MobileAppHomeExtraSections surname={surname} onSurnameChange={onSurnameChange} />
      </main>

      <MobileAppBottomDock />
    </div>
  )
}
