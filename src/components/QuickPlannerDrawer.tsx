import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PACKAGE_TYPES, type MapRegionId, type PackageTypeId } from '../data/builderRoutes'
import { ModalDialog } from './ModalDialog'

interface QuickPlannerDrawerProps {
  open: boolean
  onClose: () => void
  onOpenScheduleCall: (note: string) => void
}

const FOCUS_REGIONS: readonly { id: MapRegionId; note: string }[] = [
  { id: 'Sikkim', note: 'Gangtok, North Sikkim Snow Passes, Zuluk' },
  { id: 'Darjeeling', note: 'Tea Hills, Sandakphu 4x4, Kalimpong' },
  { id: 'Bhutan', note: 'Jaigaon Gate, Thimphu, Punakha, Paro' },
  { id: 'Meghalaya', note: 'Shillong, Sohra, Nongriat, Dawki' },
  { id: 'Arunachal', note: 'Dirang, Sela Pass, Tawang' },
  { id: 'Nepal', note: 'Panitanki Gate, Kathmandu, Pokhara' },
] as const

const STAY_TIERS = [
  { id: 'economy', label: '1. Economy', note: 'Clean local homestays & mountain lodges' },
  { id: 'standard', label: '2. Standard', note: 'Verified boutique valley hotels' },
  { id: 'luxury', label: '3. Luxury', note: 'Tea-estate bungalows & premier stays' },
] as const

export function QuickPlannerDrawer({ open, onClose, onOpenScheduleCall }: QuickPlannerDrawerProps) {
  const navigate = useNavigate()
  const [region, setRegion] = useState<MapRegionId>('Sikkim')
  const [tripType, setTripType] = useState<PackageTypeId>('family')
  const [stayTier, setStayTier] = useState<'economy' | 'standard' | 'luxury'>('standard')

  const handleLaunchAtlas = () => {
    onClose()
    void navigate(`/atlas?region=${encodeURIComponent(region)}&style=${tripType}&tier=${stayTier}`)
  }

  return (
    <ModalDialog open={open} onClose={onClose} labelledBy="quick-planner-title">
      <div className="max-h-[85vh] overflow-y-auto overscroll-contain p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <span className="font-mono-tag text-xs text-brass-deep">
              Quick Trip Starter · Opens Interactive Atlas
            </span>
            <h3 id="quick-planner-title" className="font-display mt-1 text-3xl text-forest">
              Where are the mountains calling you?
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick planner"
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-parchment text-forest hover:border-brass"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <p className="text-xs font-semibold text-forest">1. Pick Your Northeast or Bhutan Corridor</p>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {FOCUS_REGIONS.map((item) => {
                const selected = item.id === region
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setRegion(item.id)}
                    className={`min-h-11 cursor-pointer rounded-[8px] border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                      selected
                        ? 'border-forest bg-forest text-parchment'
                        : 'border-hairline bg-parchment text-forest hover:border-brass'
                    }`}
                  >
                    <span className="block text-sm font-semibold">{item.id}</span>
                    <span className={`block text-xs ${selected ? 'text-parchment/85' : 'text-forest-secondary'}`}>
                      {item.note}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-forest">2. Who Is Travelling?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {PACKAGE_TYPES.map((t) => {
                const selected = t.id === tripType
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setTripType(t.id)}
                    className={`min-h-11 cursor-pointer rounded-full border px-4 py-2 text-xs font-medium ${
                      selected
                        ? 'border-forest bg-forest text-parchment'
                        : 'border-hairline bg-parchment text-forest-secondary hover:border-brass hover:text-forest'
                    }`}
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-forest">3. Stay Comfort Tier</p>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {STAY_TIERS.map((tier) => {
                const selected = tier.id === stayTier
                return (
                  <button
                    key={tier.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setStayTier(tier.id)}
                    className={`min-h-11 cursor-pointer rounded-[8px] border px-3 py-2.5 text-left ${
                      selected
                        ? 'border-forest bg-forest text-parchment'
                        : 'border-hairline bg-parchment text-forest hover:border-brass'
                    }`}
                  >
                    <span className="block text-xs font-semibold">{tier.label}</span>
                    <span className={`mt-0.5 block text-xs ${selected ? 'text-parchment/80' : 'text-forest-secondary'}`}>
                      {tier.note}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
          <button
            type="button"
            onClick={() => {
              onClose()
              onOpenScheduleCall(`${region} · ${tripType} · ${stayTier} stay tier`)
            }}
            className="min-h-11 cursor-pointer rounded-full border border-brass bg-parchment px-4 py-2 text-xs font-semibold text-forest hover:bg-parchment-deep"
          >
            Prefer a Call Instead
          </button>
          <button
            type="button"
            onClick={handleLaunchAtlas}
            className="min-h-11 cursor-pointer rounded-full bg-forest px-6 py-2.5 text-xs font-semibold text-parchment hover:opacity-90"
          >
            Launch Interactive Atlas →
          </button>
        </div>
      </div>
    </ModalDialog>
  )
}
