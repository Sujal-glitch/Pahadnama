import { useEffect, useMemo, useState, useTransition } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { DemoPackageCard } from '../components/DemoPackageCard'
import { PackageModal } from '../components/PackageModal'
import { PageShell } from '../components/PageShell'
import { PACKAGE_REGIONS, SIGNATURE_PACKAGES, type PackageRegion, type SignaturePackage } from '../data/packages'
import { useShortlist } from '../hooks/useShortlist'

const DAYS_FILTERS = [
  { id: 'all', label: 'Any Days' },
  { id: '4-5', label: '4–5 Days' },
  { id: '6', label: '6 Days' },
  { id: '7', label: '7 Days' },
] as const

const STAY_TIER_FILTERS = [
  { id: 'all', label: 'All Stay Tiers' },
  { id: 'economy', label: 'Economy' },
  { id: 'standard', label: 'Standard' },
  { id: 'luxury', label: 'Luxury' },
] as const

const VEHICLE_FILTERS = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'Small Cab', label: 'Small Cab' },
  { id: 'Big Cab', label: 'Big Cab / Crysta' },
  { id: 'SUV', label: 'Hill SUV / 4x4' },
] as const

export function JourneysPage() {
  const { slug } = useParams<{ slug?: string }>()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const query = searchParams.get('q') ?? ''
  const [region, setRegion] = useState<PackageRegion>('All')
  const [daysFilter, setDaysFilter] = useState<(typeof DAYS_FILTERS)[number]['id']>('all')
  const [stayTier, setStayTier] = useState<(typeof STAY_TIER_FILTERS)[number]['id']>('all')
  const [vehicleFilter, setVehicleFilter] = useState<(typeof VEHICLE_FILTERS)[number]['id']>('all')
  const [elderKidOnly, setElderKidOnly] = useState(false)
  const [selectedPkg, setSelectedPkg] = useState<SignaturePackage | null>(() =>
    slug ? SIGNATURE_PACKAGES.find((p) => p.slug === slug) ?? null : null
  )

  const { savedIds, toggleSaved } = useShortlist()
  const savedSet = useMemo(() => new Set(savedIds), [savedIds])

  // Inject dynamic TouristTrip JSON-LD for catalog SEO/AEO
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'pahadnama-journeys-jsonld'
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Pahadnama Certified Himalayan Packages',
      itemListElement: SIGNATURE_PACKAGES.map((pkg, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'TouristTrip',
          name: pkg.title,
          description: pkg.hook,
          touristType: pkg.packageTypes.join(', '),
        },
      })),
    })
    document.head.appendChild(script)
    return () => {
      document.getElementById('pahadnama-journeys-jsonld')?.remove()
    }
  }, [])

  const exclusives = useMemo(
    () => SIGNATURE_PACKAGES.filter((p) => p.certifiedExclusive),
    []
  )

  const filteredCatalog = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return SIGNATURE_PACKAGES.filter((pkg) => {
      if (region !== 'All' && pkg.region !== region) return false
      if (daysFilter === '4-5' && pkg.durationDays > 5) return false
      if (daysFilter === '6' && pkg.durationDays !== 6) return false
      if (daysFilter === '7' && pkg.durationDays < 7) return false
      if (stayTier !== 'all' && !pkg.stayTiers.includes(stayTier)) return false
      if (vehicleFilter !== 'all' && !pkg.recommendedCab.includes(vehicleFilter)) return false
      if (elderKidOnly && !pkg.elderKidFriendly) return false
      if (needle) {
        const hay = `${pkg.title} ${pkg.region} ${pkg.hook} ${pkg.routeHops.join(' ')}`.toLowerCase()
        if (!hay.includes(needle)) return false
      }
      return true
    })
  }, [daysFilter, elderKidOnly, query, region, stayTier, vehicleFilter])

  const handleToggleSave = (pkgId: string) => {
    const saved = savedSet.has(pkgId)
    toggleSaved(pkgId)
    toast.success(saved ? 'Removed from shortlist.' : 'Saved to shortlist.')
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Header + Amazon-Style Big Search Bar */}
        <div className="border-b border-hairline pb-7">
          <span className="font-mono-tag text-xs text-brass-deep">
            SIKKIM &amp; DARJEELING FIRST · EXPANDING ACROSS 6 CORRIDORS
          </span>
          <h1 className="font-display mt-1.5 text-4xl font-normal text-forest sm:text-5xl">
            Pahadnama Certified Journeys Catalog
          </h1>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <label htmlFor="catalog-search" className="sr-only">
              Search Himalayan circuits
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => {
                const next = e.target.value
                setSearchParams(next.trim() ? { q: next.trim() } : {}, { replace: true })
              }}
              placeholder="Search destinations, passes, or routes (e.g. North Sikkim, Zuluk, Sandakphu, Bhutan)..."
              className="min-h-12 flex-1 rounded-[8px] border border-hairline bg-parchment px-4 py-2.5 text-base text-forest placeholder:text-forest-secondary/65 focus:border-brass focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                setRegion('All')
                setDaysFilter('all')
                setStayTier('all')
                setVehicleFilter('all')
                setElderKidOnly(false)
                setSearchParams({}, { replace: true })
              }}
              className="min-h-12 cursor-pointer rounded-full border border-hairline bg-parchment-deep px-5 py-2.5 text-xs font-semibold text-forest hover:border-brass"
            >
              Reset All Filters
            </button>
          </div>
        </div>

        {/* Filter Pills Row */}
        <div className="mt-5 space-y-3 rounded-[8px] border border-hairline bg-parchment-deep/40 p-4">
          <div className="flex flex-wrap gap-1.5">
            {PACKAGE_REGIONS.map((reg) => (
              <button
                key={reg}
                type="button"
                aria-pressed={reg === region}
                onClick={() => startTransition(() => setRegion(reg))}
                className={`min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                  reg === region
                    ? 'border-forest bg-forest text-parchment'
                    : 'border-hairline bg-parchment text-forest-secondary hover:border-brass'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-hairline pt-3">
            {DAYS_FILTERS.map((d) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={d.id === daysFilter}
                onClick={() => setDaysFilter(d.id)}
                className={`min-h-9 cursor-pointer rounded-full border px-3 py-1 text-xs ${
                  d.id === daysFilter
                    ? 'border-brass bg-parchment font-semibold text-forest'
                    : 'border-hairline bg-parchment text-forest-secondary'
                }`}
              >
                {d.label}
              </button>
            ))}

            {STAY_TIER_FILTERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                aria-pressed={tier.id === stayTier}
                onClick={() => setStayTier(tier.id)}
                className={`min-h-9 cursor-pointer rounded-full border px-3 py-1 text-xs ${
                  tier.id === stayTier
                    ? 'border-brass bg-parchment font-semibold text-forest'
                    : 'border-hairline bg-parchment text-forest-secondary'
                }`}
              >
                {tier.label}
              </button>
            ))}

            {VEHICLE_FILTERS.map((veh) => (
              <button
                key={veh.id}
                type="button"
                aria-pressed={veh.id === vehicleFilter}
                onClick={() => setVehicleFilter(veh.id)}
                className={`min-h-9 cursor-pointer rounded-full border px-3 py-1 text-xs ${
                  veh.id === vehicleFilter
                    ? 'border-brass bg-parchment font-semibold text-forest'
                    : 'border-hairline bg-parchment text-forest-secondary'
                }`}
              >
                {veh.label}
              </button>
            ))}

            <button
              type="button"
              aria-pressed={elderKidOnly}
              onClick={() => setElderKidOnly((prev) => !prev)}
              className={`min-h-9 cursor-pointer rounded-full border px-3.5 py-1 text-xs font-semibold ${
                elderKidOnly
                  ? 'border-forest bg-forest text-parchment'
                  : 'border-brass bg-parchment text-forest'
              }`}
            >
              Elder &amp; Kid Safe Only
            </button>
          </div>
        </div>

        {/* Top Shelf: Pahadnama Certified Exclusives */}
        {!query && region === 'All' && daysFilter === 'all' && stayTier === 'all' && vehicleFilter === 'all' && !elderKidOnly && (
          <div className="mt-8">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-3xl text-forest">
                Pahadnama Certified Exclusives ✨
              </h2>
              <span className="font-mono-tag text-xs text-brass-deep">
                MOST REQUESTED CIRCUITS
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {exclusives.slice(0, 3).map((pkg, idx) => (
                <DemoPackageCard
                  key={`exc-${pkg.id}`}
                  pkg={pkg}
                  index={idx}
                  isSaved={savedSet.has(pkg.id)}
                  shouldReduceMotion={false}
                  onToggleSave={handleToggleSave}
                  onViewItinerary={setSelectedPkg}
                  onCustomize={(item) =>
                    void navigate(
                      `/atlas?gw=${item.builderGatewayId}&stops=${item.builderNodeIds.join(',')}`
                    )
                  }
                />
              ))}
            </div>
          </div>
        )}

        {/* Full Filtered Catalog */}
        <div className="mt-10">
          <div className="flex items-baseline justify-between gap-2 border-b border-hairline pb-3">
            <h2 className="font-display text-3xl text-forest">
              All Circuits ({filteredCatalog.length})
            </h2>
            <span className="font-mono-tag text-xs text-forest-secondary">
              {isPending ? 'Updating...' : 'Zero Hidden Charges · Own Fleet'}
            </span>
          </div>

          {filteredCatalog.length === 0 ? (
            <div className="mt-6 rounded-[8px] border border-hairline bg-parchment-deep/45 p-8 text-center">
              <p className="font-display text-2xl text-forest">No exact match found for that filter.</p>
              <p className="mt-2 text-sm text-forest-secondary">
                Try clearing one filter or design your own custom stop-by-stop route inside Interactive Atlas.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCatalog.map((pkg, idx) => (
                <DemoPackageCard
                  key={pkg.id}
                  pkg={pkg}
                  index={idx}
                  isSaved={savedSet.has(pkg.id)}
                  shouldReduceMotion={false}
                  onToggleSave={handleToggleSave}
                  onViewItinerary={setSelectedPkg}
                  onCustomize={(item) =>
                    void navigate(
                      `/atlas?gw=${item.builderGatewayId}&stops=${item.builderNodeIds.join(',')}`
                    )
                  }
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <PackageModal
        pkg={selectedPkg}
        onCustomize={(gw, stops) => {
          setSelectedPkg(null)
          void navigate(`/atlas?gw=${gw}&stops=${stops.join(',')}`)
        }}
        onClose={() => setSelectedPkg(null)}
      />
    </PageShell>
  )
}
