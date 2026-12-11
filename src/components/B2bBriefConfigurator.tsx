import { FrameBrassCorners, SealGroundOpsVerified } from '../assets/pahadnama-brand'
import {
  PARTNER_CORRIDORS,
  STAY_TIER_OPTIONS,
  type PartnerCorridorId,
  type PartnerStayId,
} from '../data/b2bConfig'
import { CAB_CLASSES, type CabClassId } from '../data/builderRoutes'

interface B2bBriefConfiguratorProps {
  corridorId: PartnerCorridorId
  cabId: CabClassId
  stayId: PartnerStayId
  rooms: number
  onCorridorChange: (id: PartnerCorridorId) => void
  onCabChange: (id: CabClassId) => void
  onStayChange: (id: PartnerStayId) => void
  onRoomsChange: (rooms: number) => void
}

export function B2bBriefConfigurator({
  corridorId,
  cabId,
  stayId,
  rooms,
  onCorridorChange,
  onCabChange,
  onStayChange,
  onRoomsChange,
}: B2bBriefConfiguratorProps) {
  const corridor = PARTNER_CORRIDORS.find((c) => c.id === corridorId) ?? PARTNER_CORRIDORS[0]
  const stayOpt = STAY_TIER_OPTIONS.find((s) => s.id === stayId) ?? STAY_TIER_OPTIONS[1]
  const cabMeta = CAB_CLASSES.find((c) => c.id === cabId) ?? CAB_CLASSES[1]

  return (
    <FrameBrassCorners className="rounded-[8px] border border-hairline bg-parchment p-5 sm:p-7">
      <div className="flex items-start justify-between gap-2 border-b border-hairline pb-4">
        <div>
          <span className="font-mono-tag text-xs text-brass-deep">
            PARTNER RATE GOVERNANCE · ZERO PUBLIC TARIFF LEAKS
          </span>
          <h2 className="font-display mt-1 text-3xl text-forest">
            How Our Confidential B2B Inner Circle Works
          </h2>
        </div>
        <SealGroundOpsVerified size={54} className="shrink-0 text-forest" />
      </div>

      {/* 2-Tier Progression */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-[10px] border border-hairline bg-parchment-deep/45 p-4">
          <span className="font-mono-tag text-[11px] font-semibold text-forest-secondary">
            TIER 01 · VERIFIED TRIAL PARTNER
          </span>
          <h3 className="font-display mt-1 text-xl text-forest">
            Standard White-Label Desk
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-forest-secondary">
            Start with pay-per-booking white-label ground ops across Sikkim, Darjeeling, Meghalaya, Bhutan &amp; Arunachal. Date-locked net quotes shared directly via WhatsApp.
          </p>
        </div>

        <div className="rounded-[10px] border border-brass bg-forest p-4 text-parchment">
          <span className="font-mono-tag text-[11px] font-semibold text-[#E2B459]">
            TIER 02 · VOLUME-UNLOCKED
          </span>
          <h3 className="font-display mt-1 text-xl text-parchment">
            Contracted Inner-Circle Rates
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-parchment/85">
            After completing initial bookings with our desk, unlock private contracted fleet &amp; stay slabs on our owned Sikkim &amp; Darjeeling vehicles plus priority Northeast allocations.
          </p>
        </div>
      </div>

      {/* Structured B2B Quote Brief Selector */}
      <div className="mt-6 space-y-4 border-t border-hairline pt-5">
        <div>
          <span className="block text-xs font-semibold text-forest">1. Select Corridor</span>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {PARTNER_CORRIDORS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onCorridorChange(c.id)}
                className={`min-h-11 cursor-pointer rounded-[8px] border p-2.5 text-left text-xs ${
                  c.id === corridorId
                    ? 'border-forest bg-forest text-parchment'
                    : 'border-hairline bg-parchment text-forest-secondary'
                }`}
              >
                <span className="block font-semibold">{c.label}</span>
                <span className="font-mono-tag text-[11px] opacity-80">{c.fleetTag}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-forest">2. Fleet Category</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {CAB_CLASSES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onCabChange(c.id)}
                className={`min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                  c.id === cabId
                    ? 'border-forest bg-forest text-parchment'
                    : 'border-hairline bg-parchment text-forest-secondary'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <span className="block text-xs font-semibold text-forest">3. Stay Category</span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {STAY_TIER_OPTIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onStayChange(s.id)}
                  className={`min-h-10 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium ${
                    s.id === stayId
                      ? 'border-brass bg-parchment-deep font-semibold text-forest'
                      : 'border-hairline text-forest-secondary'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="b2b-rooms" className="block text-xs font-semibold text-forest">
              4. Rooms Required ({rooms})
            </label>
            <input
              id="b2b-rooms"
              type="range"
              min={1}
              max={15}
              value={rooms}
              onChange={(e) => onRoomsChange(Number(e.target.value))}
              className="mt-3 w-full accent-forest"
            />
          </div>
        </div>

        <div className="rounded-[8px] border border-brass/75 bg-parchment-deep/65 p-4">
          <span className="font-mono-tag text-xs text-brass-deep">
            CONFIDENTIAL NET QUOTE DISPATCH
          </span>
          <p className="mt-1 text-sm font-semibold text-forest">
            {corridor.label} · {cabMeta.title} · {stayOpt.label} · {rooms} Rooms
          </p>
          <p className="mt-1 text-xs text-forest-secondary">
            Net B2B tariffs are never published openly. Submit your brief on the right to receive your agency-only quote &amp; contracted tier eligibility.
          </p>
        </div>
      </div>
    </FrameBrassCorners>
  )
}
