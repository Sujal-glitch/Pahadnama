import { Link } from 'react-router-dom'
import { FrameBrassCorners, SealBorderCleared, SealGroundOpsVerified } from '../assets/pahadnama-brand'
import { buildWhatsAppUrl } from '../data/siteConfig'

interface AtlasBudgetAsideProps {
  netIndicative: number
  perGuestIndicative: number
  routeDays: number
  nightsCount: number
  roomsNeeded: number
  cabEstimate: number
  stayEstimate: number
  addonEstimate: number
  tierLabel: string
  hasSikkimStop: boolean
  hasBhutanStop: boolean
  hasArunachalStop: boolean
  promoInput: string
  appliedPromo: { code: string; creditRupees: number; label: string } | null
  atlasBriefText: string
  onPromoInputChange: (val: string) => void
  onApplyPromo: () => void
  onOpenSchedule: () => void
}

export function AtlasBudgetAside({
  netIndicative,
  perGuestIndicative,
  routeDays,
  nightsCount,
  roomsNeeded,
  cabEstimate,
  stayEstimate,
  addonEstimate,
  tierLabel,
  hasSikkimStop,
  hasBhutanStop,
  hasArunachalStop,
  promoInput,
  appliedPromo,
  atlasBriefText,
  onPromoInputChange,
  onApplyPromo,
  onOpenSchedule,
}: AtlasBudgetAsideProps) {
  return (
    <aside className="lg:col-span-4">
      <FrameBrassCorners className="sticky top-24 rounded-[8px] border border-hairline bg-parchment p-5">
        <div className="flex items-start justify-between gap-2 border-b border-hairline pb-3.5">
          <div>
            <span className="font-mono-tag text-xs text-brass-deep">LIVE BUDGET HUD</span>
            <h2 className="font-display mt-0.5 text-3xl text-forest">
              ~₹{netIndicative.toLocaleString('en-IN')}
            </h2>
            <p className="font-mono-tag text-xs text-forest-secondary">
              ~₹{perGuestIndicative.toLocaleString('en-IN')}/guest · Indicative Estimate
            </p>
          </div>
          <SealGroundOpsVerified size={56} className="shrink-0 text-forest" />
        </div>

        <div className="mt-4 space-y-1.5 text-xs">
          {hasSikkimStop && (
            <p className="border-l-2 border-brass pl-2.5 text-forest">
              <strong>Sikkim Auto-Permit:</strong> Voter ID / Passport / DL required (Aadhaar banned).
            </p>
          )}
          {hasBhutanStop && (
            <p className="border-l-2 border-brass pl-2.5 text-forest">
              <strong>Bhutan SDF:</strong> ₹1,200/night Indian SDF (ages 6–12 ₹600; &lt;6 free).
            </p>
          )}
          {hasArunachalStop && (
            <p className="border-l-2 border-brass pl-2.5 text-forest">
              <strong>Arunachal ILP:</strong> Pre-cleared prior to Bhalukpong gate.
            </p>
          )}
        </div>

        <dl className="mt-4 space-y-2 border-t border-hairline pt-3 text-xs">
          <div className="flex justify-between">
            <dt className="text-forest-secondary">Own Fleet ({routeDays} days)</dt>
            <dd className="font-mono-tag font-semibold text-forest">~₹{cabEstimate.toLocaleString('en-IN')}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-forest-secondary">
              {tierLabel} ({roomsNeeded} rms × {nightsCount}n)
            </dt>
            <dd className="font-mono-tag font-semibold text-forest">~₹{stayEstimate.toLocaleString('en-IN')}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-forest-secondary">Selected Add-ons</dt>
            <dd className="font-mono-tag font-semibold text-forest">~₹{addonEstimate.toLocaleString('en-IN')}</dd>
          </div>
          {appliedPromo && (
            <div className="flex justify-between text-brass-deep">
              <dt>Quest Code ({appliedPromo.code})</dt>
              <dd className="font-mono-tag font-semibold">−₹{appliedPromo.creditRupees.toLocaleString('en-IN')}</dd>
            </div>
          )}
        </dl>

        <div className="mt-4 border-t border-hairline pt-3">
          <label htmlFor="atlas-quest-code" className="block text-xs font-semibold text-forest">
            Have a <code>/quest</code> Reward Code?
          </label>
          <div className="mt-1.5 flex gap-2">
            <input
              id="atlas-quest-code"
              type="text"
              value={promoInput}
              onChange={(e) => onPromoInputChange(e.target.value)}
              placeholder="e.g. QUEST-SIKKIM500"
              className="min-h-11 flex-1 rounded-[8px] border border-hairline bg-parchment px-3 py-1.5 font-mono-tag text-base text-forest focus:border-brass focus:outline-none"
            />
            <button
              type="button"
              onClick={onApplyPromo}
              className="min-h-11 cursor-pointer rounded-[8px] border border-brass bg-parchment-deep px-3 py-1.5 text-xs font-semibold text-forest hover:bg-parchment"
            >
              Apply
            </button>
          </div>
          <Link to="/quest" className="mt-1.5 inline-block text-xs text-brass-deep underline">
            Earn a free QUEST-... code in 60 seconds →
          </Link>
        </div>

        <div className="mt-5 space-y-2.5 border-t border-hairline pt-4">
          <button
            type="button"
            onClick={onOpenSchedule}
            className="min-h-11 w-full cursor-pointer rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-parchment hover:opacity-90"
          >
            Schedule Mountain Host Call
          </button>
          <a
            href={buildWhatsAppUrl(atlasBriefText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-brass bg-parchment px-5 py-2.5 text-xs font-semibold text-forest hover:bg-parchment-deep"
          >
            Send Atlas Plan on WhatsApp →
          </a>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-hairline pt-3 text-xs text-forest-secondary">
          <SealBorderCleared size={36} className="shrink-0 text-forest" />
          <span>Indicative estimate only — exact route quote confirmed per travel date with zero hidden charges.</span>
        </div>
      </FrameBrassCorners>
    </aside>
  )
}
