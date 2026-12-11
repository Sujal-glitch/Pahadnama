import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { AtlasBudgetAside } from '../components/AtlasBudgetAside'
import { AtlasControlsPanel } from '../components/AtlasControlsPanel'
import { CabSelectorModal } from '../components/CabSelectorModal'
import { PageShell } from '../components/PageShell'
import { ScheduleCallModal } from '../components/ScheduleCallModal'
import {
  ATLAS_STAY_TIERS,
  CAB_CLASSES,
  DESTINATION_ADDONS,
  GATEWAYS,
  MAP_STOPS,
  PACKAGE_TYPES,
  type AtlasStayTier,
  type CabClassId,
  type GatewayId,
  type MapRegionId,
  type PackageTypeId,
} from '../data/builderRoutes'
import { validateQuestCode } from '../data/questData'

const CAB_DAILY_INDICATIVE: Record<CabClassId, number> = {
  'small-cab': 3400,
  'big-cab': 5200,
  'non-luxury': 5800,
  'luxury-bus': 9600,
}

const REGION_DEFAULTS: Record<string, { gw: GatewayId; stops: string[] }> = {
  Sikkim: { gw: 'ixb', stops: ['gangtok', 'chungthang', 'lachen-gurudongmar', 'lachung-yumthang'] },
  Darjeeling: { gw: 'ixb', stops: ['darjeeling', 'kalimpong'] },
  Bhutan: { gw: 'jaigaon', stops: ['phuentsholing', 'bhutan-valleys'] },
  Meghalaya: { gw: 'gau', stops: ['shillong-sohra', 'nongriat-dawki'] },
  Arunachal: { gw: 'gau', stops: ['dirang-tawang'] },
  Nepal: { gw: 'panitanki', stops: ['darjeeling', 'nepal-pokhara'] },
}

function getMaxElevation(stopIds: readonly string[]): string {
  if (stopIds.includes('lachen-gurudongmar')) return '17,800 ft'
  if (stopIds.includes('lachung-yumthang')) return '15,300 ft'
  if (stopIds.includes('dirang-tawang')) return '13,700 ft'
  if (stopIds.includes('sandakphu')) return '11,930 ft'
  if (stopIds.includes('zuluk')) return '10,100 ft'
  return '7,000 ft'
}

export function AtlasPage() {
  const [searchParams] = useSearchParams()
  const initialRegion = (searchParams.get('region') as MapRegionId | null) ?? 'Sikkim'
  const regionPreset = REGION_DEFAULTS[initialRegion] ?? REGION_DEFAULTS.Sikkim
  const urlGw = (searchParams.get('gw') as GatewayId | null) ?? regionPreset.gw
  const urlStops = searchParams.get('stops')
    ? searchParams.get('stops')!.split(',').filter(Boolean)
    : regionPreset.stops
  const urlStyle = (searchParams.get('style') as PackageTypeId | null) ?? 'family'
  const urlTier = (searchParams.get('tier') as AtlasStayTier | null) ?? 'standard'

  const [gatewayId, setGatewayId] = useState<GatewayId>(
    GATEWAYS.some((g) => g.id === urlGw) ? urlGw : 'ixb'
  )
  const [regionFilter, setRegionFilter] = useState<MapRegionId | 'All'>('All')
  const [selectedStopIds, setSelectedStopIds] = useState<string[]>(urlStops)
  const [tripStyle, setTripStyle] = useState<PackageTypeId>(
    PACKAGE_TYPES.some((t) => t.id === urlStyle) ? urlStyle : 'family'
  )
  const [adults, setAdults] = useState(4)
  const [childrenCount, setChildrenCount] = useState(0)
  const [cabClassId, setCabClassId] = useState<CabClassId>('big-cab')
  const [cabModalOpen, setCabModalOpen] = useState(false)
  const [stayTier, setStayTier] = useState<AtlasStayTier>(
    ATLAS_STAY_TIERS.some((t) => t.id === urlTier) ? urlTier : 'standard'
  )
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['hardbound-ebook'])
  const [promoInput, setPromoInput] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; creditRupees: number; label: string } | null>(null)
  const [scheduleOpen, setScheduleOpen] = useState(false)

  const selectedCab = CAB_CLASSES.find((c) => c.id === cabClassId) ?? CAB_CLASSES[1]
  const selectedGateway = GATEWAYS.find((g) => g.id === gatewayId) ?? GATEWAYS[0]
  const activeTierMeta = ATLAS_STAY_TIERS.find((t) => t.id === stayTier) ?? ATLAS_STAY_TIERS[1]

  const selectedStops = useMemo(
    () =>
      selectedStopIds
        .map((id) => MAP_STOPS.find((s) => s.id === id))
        .filter((s): s is (typeof MAP_STOPS)[number] => Boolean(s)),
    [selectedStopIds]
  )

  const totalGuests = adults + childrenCount
  const routeDays = Math.max(3, Math.min(12, selectedStops.length + 2))
  const roomsNeeded = Math.max(1, Math.ceil(adults / 2))
  const nightsCount = Math.max(2, routeDays - 1)
  const cabEstimate = CAB_DAILY_INDICATIVE[cabClassId] * routeDays
  const stayEstimate = activeTierMeta.perNightIndicative * roomsNeeded * nightsCount
  const addonEstimate = selectedAddons.reduce(
    (sum, id) => sum + (DESTINATION_ADDONS.find((a) => a.id === id)?.indicative ?? 0),
    0
  )
  const netIndicative = Math.max(8500, cabEstimate + stayEstimate + addonEstimate - (appliedPromo?.creditRupees ?? 0))
  const perGuestIndicative = Math.round(netIndicative / Math.max(1, totalGuests))

  const handleToggleStop = (stopId: string) => {
    setSelectedStopIds((prev) => {
      if (prev.includes(stopId)) return prev.filter((id) => id !== stopId)
      const next = [...prev]
      if ((stopId === 'lachen-gurudongmar' || stopId === 'lachung-yumthang') && !next.includes('chungthang')) {
        if (!next.includes('gangtok')) next.push('gangtok')
        next.push('chungthang')
      }
      next.push(stopId)
      return next
    })
  }

  const handleApplyPromo = () => {
    const res = validateQuestCode(promoInput)
    if (!res.valid) {
      toast.error(res.label)
      setAppliedPromo(null)
      return
    }
    setAppliedPromo({ code: res.code, creditRupees: res.creditRupees, label: res.label })
    toast.success(`Quest code ${res.code} applied!`)
  }

  const atlasBriefText = useMemo(() => {
    const stopList = selectedStops.map((s) => s.name).join(' → ') || 'Custom stops'
    return [
      'PAHADNAMA INTERACTIVE ATLAS BRIEF',
      `Gateway: ${selectedGateway.label} | Days: ${routeDays}D/${nightsCount}N`,
      `Crew: ${adults} Adults, ${childrenCount} Kids (${tripStyle})`,
      `Route Stops: ${stopList}`,
      `Cab Class: ${selectedCab.title} | Stay Tier: ${activeTierMeta.label}`,
      appliedPromo ? `Quest Code: ${appliedPromo.code} (-₹${appliedPromo.creditRupees})` : null,
      `Indicative Estimate: ~₹${netIndicative.toLocaleString('en-IN')} (~₹${perGuestIndicative.toLocaleString('en-IN')}/guest)`,
    ]
      .filter(Boolean)
      .join('\n')
  }, [activeTierMeta.label, adults, appliedPromo, childrenCount, netIndicative, nightsCount, perGuestIndicative, routeDays, selectedCab.title, selectedGateway.label, selectedStops, tripStyle])

  return (
    <PageShell initialCallNote={`Atlas Plan: ${selectedStops.map((s) => s.name).join(' → ')}`}>
      <section className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-hairline pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono-tag text-xs text-brass-deep">
              INTERACTIVE ATLAS · LIVE TRIP &amp; BUDGET WORKSPACE
            </span>
            <h1 className="font-display mt-1 text-3xl leading-tight font-normal text-forest sm:text-5xl">
              Craft Your Himalayan Route Map
            </h1>
            <p className="mt-2 max-w-[60ch] text-sm text-forest-secondary">
              Tap mountain stops, choose your cab and stay comfort tier, inspect permit rules automatically, and share your exact plan with our Mountain Host. 🗺️
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-[8px] border border-hairline bg-parchment-deep/55 p-3 text-center sm:min-w-[320px]">
            <div>
              <span className="font-mono-tag block text-xs text-forest-secondary">Duration</span>
              <span className="font-display text-2xl text-forest">{routeDays}D / {nightsCount}N</span>
            </div>
            <div className="border-x border-hairline px-2">
              <span className="font-mono-tag block text-xs text-forest-secondary">Drive Time</span>
              <span className="font-display text-2xl text-forest">~{Math.max(4, selectedStops.length * 4)} hrs</span>
            </div>
            <div>
              <span className="font-mono-tag block text-xs text-forest-secondary">Max Alt</span>
              <span className="font-display text-2xl text-brass-deep">{getMaxElevation(selectedStopIds)}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <AtlasControlsPanel
            gatewayId={gatewayId}
            regionFilter={regionFilter}
            selectedStopIds={selectedStopIds}
            hasSikkimStop={selectedStops.some((s) => s.region === 'Sikkim')}
            selectedCab={selectedCab}
            adults={adults}
            childrenCount={childrenCount}
            tripStyle={tripStyle}
            stayTier={stayTier}
            selectedAddons={selectedAddons}
            onGatewayChange={setGatewayId}
            onRegionFilterChange={setRegionFilter}
            onToggleStop={handleToggleStop}
            onOpenCabModal={() => setCabModalOpen(true)}
            onAdultsDelta={(d) => setAdults((v) => Math.max(1, Math.min(20, v + d)))}
            onChildrenDelta={(d) => setChildrenCount((v) => Math.max(0, Math.min(12, v + d)))}
            onTripStyleChange={setTripStyle}
            onStayTierChange={setStayTier}
            onToggleAddon={(id) =>
              setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]))
            }
          />

          <AtlasBudgetAside
            netIndicative={netIndicative}
            perGuestIndicative={perGuestIndicative}
            routeDays={routeDays}
            nightsCount={nightsCount}
            roomsNeeded={roomsNeeded}
            cabEstimate={cabEstimate}
            stayEstimate={stayEstimate}
            addonEstimate={addonEstimate}
            tierLabel={activeTierMeta.label}
            hasSikkimStop={selectedStops.some((s) => s.region === 'Sikkim')}
            hasBhutanStop={selectedStops.some((s) => s.region === 'Bhutan')}
            hasArunachalStop={selectedStops.some((s) => s.region === 'Arunachal')}
            promoInput={promoInput}
            appliedPromo={appliedPromo}
            atlasBriefText={atlasBriefText}
            onPromoInputChange={setPromoInput}
            onApplyPromo={handleApplyPromo}
            onOpenSchedule={() => setScheduleOpen(true)}
          />
        </div>
      </section>

      <CabSelectorModal
        open={cabModalOpen}
        selectedCabId={cabClassId}
        totalGuests={totalGuests}
        onSelectCab={setCabClassId}
        onClose={() => setCabModalOpen(false)}
      />

      <ScheduleCallModal
        open={scheduleOpen}
        initialNote={atlasBriefText}
        onClose={() => setScheduleOpen(false)}
      />
    </PageShell>
  )
}
