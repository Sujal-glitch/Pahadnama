import {
  ATLAS_STAY_TIERS,
  DESTINATION_ADDONS,
  GATEWAYS,
  PACKAGE_TYPES,
  type AtlasStayTier,
  type CabClassOption,
  type GatewayId,
  type MapRegionId,
  type PackageTypeId,
} from '../data/builderRoutes'
import { ConstructingMapCanvas } from './ConstructingMapCanvas'

interface AtlasControlsPanelProps {
  gatewayId: GatewayId
  regionFilter: MapRegionId | 'All'
  selectedStopIds: readonly string[]
  hasSikkimStop: boolean
  selectedCab: CabClassOption
  adults: number
  childrenCount: number
  tripStyle: PackageTypeId
  stayTier: AtlasStayTier
  selectedAddons: readonly string[]
  onGatewayChange: (gw: GatewayId) => void
  onRegionFilterChange: (reg: MapRegionId | 'All') => void
  onToggleStop: (stopId: string) => void
  onOpenCabModal: () => void
  onAdultsDelta: (delta: number) => void
  onChildrenDelta: (delta: number) => void
  onTripStyleChange: (style: PackageTypeId) => void
  onStayTierChange: (tier: AtlasStayTier) => void
  onToggleAddon: (addonId: string) => void
}

export function AtlasControlsPanel({
  gatewayId,
  regionFilter,
  selectedStopIds,
  hasSikkimStop,
  selectedCab,
  adults,
  childrenCount,
  tripStyle,
  stayTier,
  selectedAddons,
  onGatewayChange,
  onRegionFilterChange,
  onToggleStop,
  onOpenCabModal,
  onAdultsDelta,
  onChildrenDelta,
  onTripStyleChange,
  onStayTierChange,
  onToggleAddon,
}: AtlasControlsPanelProps) {
  return (
    <div className="space-y-6 lg:col-span-8">
      <div className="rounded-[8px] border border-hairline bg-parchment p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-forest">1. Pick Arrival Gateway &amp; Filter Region</span>
          {hasSikkimStop && (
            <span className="font-mono-tag inline-flex items-center rounded-full border border-brass bg-parchment-deep px-3 py-1 text-xs font-semibold text-brass-deep">
              Sikkim Auto-Permit: Voter ID / Passport / DL (No Aadhaar)
            </span>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {GATEWAYS.map((gw) => (
            <button
              key={gw.id}
              type="button"
              aria-pressed={gw.id === gatewayId}
              onClick={() => onGatewayChange(gw.id)}
              className={`min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                gw.id === gatewayId
                  ? 'border-forest bg-forest text-parchment'
                  : 'border-hairline bg-parchment text-forest-secondary hover:border-brass'
              }`}
            >
              {gw.label}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-hairline pt-3">
          {(['All', 'Sikkim', 'Darjeeling', 'Bhutan', 'Meghalaya', 'Arunachal', 'Nepal'] as const).map((reg) => (
            <button
              key={reg}
              type="button"
              aria-pressed={reg === regionFilter}
              onClick={() => onRegionFilterChange(reg)}
              className={`min-h-9 cursor-pointer rounded-full border px-3 py-1 text-xs font-medium ${
                reg === regionFilter
                  ? 'border-brass bg-parchment-deep font-semibold text-forest'
                  : 'border-hairline bg-parchment text-forest-secondary hover:border-brass'
              }`}
            >
              {reg}
            </button>
          ))}
        </div>
      </div>

      <ConstructingMapCanvas
        gatewayId={gatewayId}
        selectedStopIds={selectedStopIds}
        activeRegionFilter={regionFilter}
        onToggleStop={onToggleStop}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-[8px] border border-hairline bg-parchment p-4">
          <span className="font-mono-tag text-xs text-brass-deep">2. OWN FLEET VEHICLE</span>
          <p className="font-display mt-1 text-2xl text-forest">{selectedCab.title}</p>
          <p className="text-xs text-forest-secondary">
            {selectedCab.examples} · {selectedCab.capacity}
          </p>
          <button
            type="button"
            onClick={onOpenCabModal}
            className="mt-3 min-h-11 cursor-pointer rounded-full border border-brass bg-parchment-deep px-4 py-2 text-xs font-semibold text-forest hover:bg-parchment"
          >
            Change Cab Class
          </button>
        </div>

        <div className="rounded-[8px] border border-hairline bg-parchment p-4">
          <span className="font-mono-tag text-xs text-brass-deep">3. CREW &amp; STYLE</span>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-forest">Adults: {adults}</span>
            <div className="flex gap-1.5">
              <button type="button" onClick={() => onAdultsDelta(-1)} aria-label="Decrease adults" className="size-9 cursor-pointer rounded-full border border-hairline text-sm font-bold">−</button>
              <button type="button" onClick={() => onAdultsDelta(1)} aria-label="Increase adults" className="size-9 cursor-pointer rounded-full border border-hairline text-sm font-bold">+</button>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-forest">Kids (&lt;12 yrs): {childrenCount}</span>
            <div className="flex gap-1.5">
              <button type="button" onClick={() => onChildrenDelta(-1)} aria-label="Decrease children" className="size-9 cursor-pointer rounded-full border border-hairline text-sm font-bold">−</button>
              <button type="button" onClick={() => onChildrenDelta(1)} aria-label="Increase children" className="size-9 cursor-pointer rounded-full border border-hairline text-sm font-bold">+</button>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {PACKAGE_TYPES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onTripStyleChange(t.id)}
                className={`min-h-8 cursor-pointer rounded-full px-2.5 text-xs font-medium ${
                  tripStyle === t.id ? 'bg-forest text-parchment' : 'border border-hairline text-forest-secondary'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[8px] border border-hairline bg-parchment p-4">
        <span className="font-mono-tag text-xs text-brass-deep">4. STAY COMFORT TIER</span>
        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {ATLAS_STAY_TIERS.map((tier) => {
            const active = tier.id === stayTier
            return (
              <button
                key={tier.id}
                type="button"
                aria-pressed={active}
                onClick={() => onStayTierChange(tier.id)}
                className={`min-h-11 cursor-pointer rounded-[8px] border p-3.5 text-left transition-colors duration-150 ${
                  active
                    ? 'border-forest bg-forest text-parchment'
                    : 'border-hairline bg-parchment-deep/35 text-forest hover:border-brass'
                }`}
              >
                <p className="font-display text-xl">{tier.label}</p>
                <p className={`mt-1 text-xs ${active ? 'text-parchment/85' : 'text-forest-secondary'}`}>{tier.note}</p>
                <p className={`font-mono-tag mt-2 text-xs ${active ? 'text-[#E2B459]' : 'text-brass-deep'}`}>
                  ~₹{tier.perNightIndicative.toLocaleString('en-IN')}/room/night (est.)
                </p>
              </button>
            )
          })}
        </div>
      </div>

      <div className="rounded-[8px] border border-hairline bg-parchment p-4">
        <span className="font-mono-tag text-xs text-brass-deep">5. DESTINATION ADD-ONS</span>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {DESTINATION_ADDONS.map((addon) => {
            const checked = selectedAddons.includes(addon.id)
            return (
              <button
                key={addon.id}
                type="button"
                aria-pressed={checked}
                onClick={() => onToggleAddon(addon.id)}
                className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-[8px] border px-3.5 py-2 text-left text-xs ${
                  checked
                    ? 'border-brass bg-parchment-deep font-semibold text-forest'
                    : 'border-hairline bg-parchment text-forest-secondary hover:border-brass'
                }`}
              >
                <span>{addon.label}</span>
                <span className="font-mono-tag shrink-0 text-xs text-brass-deep">
                  {addon.indicative === 0 ? 'Complimentary' : `+₹${addon.indicative.toLocaleString('en-IN')}`}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
