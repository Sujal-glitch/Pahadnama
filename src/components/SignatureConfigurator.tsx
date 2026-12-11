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

interface SignatureConfiguratorProps {
  personaId: TravellerPersonaId
  stayTier: StayTierId
  cabId: CabCategoryId
  onPersonaChange: (next: TravellerPersonaId) => void
  onStayTierChange: (next: StayTierId) => void
  onCabIdChange: (next: CabCategoryId) => void
}

export function SignatureConfigurator({
  personaId,
  stayTier,
  cabId,
  onPersonaChange,
  onStayTierChange,
  onCabIdChange,
}: SignatureConfiguratorProps) {
  const activeTier = STAY_TIERS.find((t) => t.id === stayTier) ?? STAY_TIERS[1]
  const activeCab = CAB_CATEGORIES.find((c) => c.id === cabId) ?? CAB_CATEGORIES[1]
  const prescription = buildGroundPrescription(personaId, stayTier, cabId)

  return (
    <div className="apple-glass-light mt-7 space-y-4 rounded-[20px] p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
        {/* Row 1: Who's Travelling? */}
        <div className="lg:col-span-5">
          <span className="font-mono-tag block text-[11px] font-semibold tracking-wide text-brass-deep uppercase">
            1. Who&apos;s Travelling?
          </span>
          <div
            role="group"
            aria-label="Choose who is travelling"
            className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
          >
            {TRAVELLER_PERSONAS.map((persona) => {
              const selected = persona.id === personaId
              return (
                <button
                  key={persona.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onPersonaChange(persona.id)}
                  className={`min-h-10 cursor-pointer rounded-full border px-2.5 py-1.5 text-center text-xs font-semibold transition-all duration-150 ${
                    selected
                      ? 'border-forest bg-forest text-parchment shadow-sm'
                      : 'border-hairline bg-parchment/90 text-forest hover:border-brass'
                  }`}
                >
                  {persona.label}
                </button>
              )
            })}
          </div>
          <p className="mt-1.5 text-xs text-forest-secondary">{prescription.persona.pacingRule}</p>
        </div>

        {/* Row 2: Stay Comfort */}
        <div className="lg:col-span-3">
          <span className="font-mono-tag block text-[11px] font-semibold tracking-wide text-brass-deep uppercase">
            2. Stay Comfort
          </span>
          <div
            role="group"
            aria-label="Choose stay comfort tier"
            className="mt-2 inline-flex w-full rounded-full border border-hairline bg-parchment-deep/75 p-1"
          >
            {STAY_TIERS.map((tier) => {
              const selected = tier.id === stayTier
              return (
                <button
                  key={tier.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onStayTierChange(tier.id)}
                  className={`min-h-10 flex-1 cursor-pointer rounded-full px-2.5 py-1.5 text-xs font-semibold transition-all duration-150 ${
                    selected
                      ? 'bg-forest text-parchment shadow-sm'
                      : 'text-forest-secondary hover:text-forest'
                  }`}
                >
                  {tier.label}
                </button>
              )
            })}
          </div>
          <p className="mt-1.5 truncate text-xs text-forest-secondary">{activeTier.shortNote}</p>
        </div>

        {/* Row 3: Cab Category */}
        <div className="lg:col-span-4">
          <span className="font-mono-tag block text-[11px] font-semibold tracking-wide text-brass-deep uppercase">
            3. Cab Category
          </span>
          <div
            role="group"
            aria-label="Choose cab fleet category"
            className="mt-2 grid grid-cols-2 gap-1.5"
          >
            {CAB_CATEGORIES.map((cab) => {
              const selected = cab.id === cabId
              return (
                <button
                  key={cab.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onCabIdChange(cab.id)}
                  className={`min-h-10 cursor-pointer rounded-[12px] border px-2.5 py-1.5 text-left transition-all duration-150 ${
                    selected
                      ? 'border-forest bg-forest text-parchment shadow-sm'
                      : 'border-hairline bg-parchment/90 text-forest hover:border-brass'
                  }`}
                >
                  <span className="block truncate text-xs font-semibold leading-tight">
                    {cab.label}
                  </span>
                  <span
                    className={`mt-0.5 block truncate text-[10px] ${
                      selected ? 'text-[#E2B459]' : 'text-forest-secondary'
                    }`}
                  >
                    {cab.onDemand ? 'On Demand' : cab.badge}
                  </span>
                </button>
              )
            })}
          </div>
          <p className="mt-1.5 truncate text-xs text-forest-secondary">
            <strong className="text-forest">{activeCab.models}</strong>
          </p>
        </div>
      </div>

      {/* Ground Prescription Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-hairline bg-parchment/90 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tag rounded-full bg-forest px-2.5 py-0.5 text-[10px] font-semibold text-[#E2B459]">
            GROUND PRESCRIPTION
          </span>
          <p className="text-xs font-semibold text-forest">{prescription.summaryLine}</p>
        </div>
        <span className="font-mono-tag text-[11px] text-brass-deep">
          {prescription.persona.shortTag} · ₹0 due today
        </span>
      </div>
    </div>
  )
}
