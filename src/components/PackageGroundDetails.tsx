import { useState } from 'react'
import {
  FrameBrassCorners,
  GlyphAcclimatizedPace,
  GlyphFearCancelled,
  GlyphInnerLinePermit,
  GlyphOwnHillSuv,
} from '../assets/pahadnama-brand'
import {
  type CorridorGroundProfile,
  SAMPLE_STAYS_DISCLAIMER,
} from '../data/groundIntelligence'
import type { SignaturePackage } from '../data/packages'

interface PackageGroundDetailsProps {
  pkg: SignaturePackage
  groundProfile: CorridorGroundProfile
  stayTierLabel: string
}

export function PackageGroundDetails({
  pkg,
  groundProfile,
  stayTierLabel,
}: PackageGroundDetailsProps) {
  const [showAllDays, setShowAllDays] = useState(true)

  return (
    <>
      {/* Verified Sample Route Stays by Overnight Town */}
      <div className="rounded-[12px] border border-hairline bg-parchment-deep/35 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono-tag text-xs font-semibold text-forest">
            Sample Route Stays (or similar verified tier)
          </p>
          <span className="font-mono-tag text-[10px] text-brass-deep">
            {stayTierLabel} Tier · Date-Locked
          </span>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {groundProfile.overnightHubs.map((hub) => (
            <div key={hub.town} className="rounded-[8px] border border-hairline bg-parchment p-3">
              <p className="font-mono-tag text-[11px] font-semibold text-brass-deep">
                {hub.town}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {hub.sampleStays.map((stayName) => (
                  <span
                    key={stayName}
                    className="rounded-full border border-hairline bg-parchment-deep/55 px-2.5 py-0.5 text-[11px] font-medium text-forest"
                  >
                    {stayName}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-[11px] text-forest-secondary">{SAMPLE_STAYS_DISCLAIMER}</p>
      </div>

      {/* Meal Plan Psychology & Optional Extras */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-[8px] border border-hairline bg-parchment p-4">
          <span className="font-mono-tag text-[11px] font-semibold text-brass-deep">
            MEAL PLAN PSYCHOLOGY
          </span>
          <p className="mt-1 text-sm font-semibold text-forest">
            {groundProfile.mealPlanTitle}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-forest-secondary">
            {groundProfile.mealPlanReason}
          </p>
        </div>

        <div className="rounded-[8px] border border-hairline bg-parchment p-4">
          <span className="font-mono-tag text-[11px] font-semibold text-brass-deep">
            OPTIONAL EXTRAS (QUOTED SEPARATELY)
          </span>
          <ul className="mt-2 space-y-1.5 text-xs">
            {groundProfile.optionalExtras.map((extra) => (
              <li key={extra.label} className="leading-snug text-forest-secondary">
                <strong className="text-forest">{extra.label}:</strong> {extra.note}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Upfront Inclusions vs No-Hidden-Charges Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-[8px] border border-hairline bg-parchment p-4">
          <p className="font-mono-tag text-xs text-forest">Upfront Inclusions</p>
          <ul className="mt-2.5 space-y-2 text-xs text-forest-secondary">
            {pkg.inclusions.map((item, idx) => (
              <li key={item} className="flex items-center gap-2">
                {idx === 0 ? (
                  <GlyphOwnHillSuv size={16} className="shrink-0 text-forest" />
                ) : idx === 1 ? (
                  <GlyphInnerLinePermit size={16} className="shrink-0 text-forest" />
                ) : (
                  <GlyphAcclimatizedPace size={16} className="shrink-0 text-forest" />
                )}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[8px] border border-hairline bg-parchment p-4">
          <p className="font-mono-tag text-xs text-brass-deep">Crossed-Out Exclusions</p>
          <ul className="mt-2.5 space-y-2 text-xs text-forest-secondary">
            {pkg.noHiddenCharges.map((line) => (
              <li key={line} className="flex items-center gap-2">
                <GlyphFearCancelled size={16} className="shrink-0 text-forest" />
                <span className="line-through decoration-brass/80">{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Traya-Style Who Should Skip / Adjust Readiness Box */}
      <FrameBrassCorners className="rounded-[8px] border border-hairline bg-parchment-deep/55 p-4 text-xs leading-relaxed">
        <p className="font-semibold text-forest">Who Should Skip / Adjust</p>
        <p className="mt-1.5 text-forest-secondary">{pkg.readinessNote}</p>
        <div className="mt-3 grid grid-cols-1 gap-2 border-t border-hairline pt-2.5 sm:grid-cols-2">
          <p>
            <strong className="text-forest">Best Window:</strong> {pkg.bestMonths}
          </p>
          <p>
            <strong className="text-error">Watch / Skip:</strong> {pkg.skipMonths}
          </p>
        </div>
        <p className="mt-2 border-t border-hairline pt-2 text-forest-secondary">
          <strong className="text-forest">Permit Rule:</strong> {pkg.permitNote}
        </p>
      </FrameBrassCorners>

      {/* Day-by-Day Route */}
      <div>
        <div className="flex items-center justify-between">
          <p className="font-mono-tag text-xs text-brass-deep">Day-by-Day Route Plan</p>
          <button
            type="button"
            onClick={() => setShowAllDays((prev) => !prev)}
            className="min-h-11 cursor-pointer px-2 text-xs font-semibold text-forest underline underline-offset-4"
          >
            {showAllDays ? 'Collapse' : 'Expand'}
          </button>
        </div>
        {showAllDays && (
          <ol className="mt-2 space-y-2">
            {pkg.dayByDay.map((stop) => (
              <li
                key={stop.day}
                className="flex flex-col gap-0.5 rounded-[8px] border border-hairline bg-parchment p-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono-tag text-xs font-semibold text-brass-deep">
                    {stop.day}
                  </span>
                  <span className="text-sm font-semibold text-forest">{stop.title}</span>
                </div>
                <span className="font-mono-tag text-xs text-forest-secondary">{stop.route}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </>
  )
}
