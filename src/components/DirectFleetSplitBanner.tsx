import { useState } from 'react'
import { TrioChachaSvg } from '../assets/trio'

interface DirectFleetSplitBannerProps {
  onOpenQuickPlanner: () => void
}

const CHACHA_MYTH_BUSTERS = [
  '“Four middlemen for one mountain cab? Even mountain yaks laugh at that!”',
  '“Portals sell cheap sedans—then dump your bags at Rangpo in the rain!”',
  '“Ask any broker who drives above Chungthang—they’ll put you on hold!”',
] as const

const PORTAL_HOPS = ['You', 'Online Portal', 'Sub-Broker', 'Random Cab'] as const

const PORTAL_PAIN_POINTS = [
  'Hidden border, permit & driver markups',
  'Rangpo & Jaigaon cab handover confusion',
  'Zero local accountability when passes snow over',
] as const

const DIRECT_PROOFS = [
  'Owned WB & SK cabs + verified 6-corridor NE ground ops',
  'Seamless Rangpo, Jaigaon, Guwahati & Bhalukpong sync',
  'Dedicated Pahadi Host Coach on WhatsApp end-to-end',
] as const

export function DirectFleetSplitBanner({ onOpenQuickPlanner }: DirectFleetSplitBannerProps) {
  const [chachaIdx, setChachaIdx] = useState(0)

  return (
    <section
      id="direct-fleet-proof"
      aria-labelledby="direct-fleet-heading"
      className="border-t border-hairline bg-parchment py-16 text-forest md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <span className="font-mono-tag text-xs text-brass-deep">
            WHY DIRECT NORTHEAST GROUND OPS MATTER
          </span>
          <h2
            id="direct-fleet-heading"
            className="font-display mt-1.5 text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.04] font-normal tracking-[-0.02em] text-forest"
          >
            Four Middleman Layers vs. One Direct Ground Desk
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Typical Travel Portals (Muted Stone) */}
          <div className="flex flex-col justify-between rounded-[20px] border border-hairline bg-parchment-deep/75 p-6 sm:p-8 lg:col-span-5">
            <div>
              <span className="font-mono-tag text-[11px] font-semibold text-forest-secondary">
                TYPICAL TRAVEL PORTALS
              </span>
              <h3 className="font-display mt-1 text-2xl text-forest">
                Broken Broker Relay Chain
              </h3>

              {/* 4-Node Tangled Chain */}
              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                {PORTAL_HOPS.map((hop, idx) => (
                  <div key={hop} className="flex items-center gap-1.5">
                    <span className="font-mono-tag rounded-full border border-hairline bg-parchment px-3 py-1 text-[11px] text-forest-secondary">
                      {hop}
                    </span>
                    {idx < PORTAL_HOPS.length - 1 && (
                      <span aria-hidden="true" className="text-xs text-brass-deep">
                        ⇢
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-forest-secondary">
                {PORTAL_PAIN_POINTS.map((pain) => (
                  <li key={pain} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-error/40 text-xs font-bold text-error"
                    >
                      ✕
                    </span>
                    <span className="line-through decoration-error/60">{pain}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Chacha Myth-Buster Quote */}
            <button
              type="button"
              onClick={() => setChachaIdx((prev) => (prev + 1) % CHACHA_MYTH_BUSTERS.length)}
              className="group/trio mt-5 flex w-full cursor-pointer items-center gap-3 rounded-[14px] border border-hairline bg-parchment/90 p-3 text-left transition-colors hover:border-brass"
            >
              <TrioChachaSvg variant="bust" className="h-11 w-auto shrink-0" />
              <div className="min-w-0">
                <span className="font-mono-tag block text-[10px] font-semibold text-brass-deep">
                  CHACHA SAYS (TAP FOR NEXT MYTH)
                </span>
                <p className="mt-0.5 text-xs leading-snug font-medium text-forest">
                  {CHACHA_MYTH_BUSTERS[chachaIdx]}
                </p>
              </div>
            </button>
          </div>

          {/* Right: Pahadnama Direct Northeast Fleet (Deep Forest + Brass) */}
          <div className="flex flex-col justify-between rounded-[20px] border border-brass bg-forest p-6 text-parchment shadow-[0_22px_48px_-24px_rgba(17,50,27,0.55)] sm:p-8 lg:col-span-7">
            <div>
              <span className="font-mono-tag text-[11px] font-semibold text-[#E2B459]">
                PAHADNAMA DIRECT
              </span>
              <h3 className="font-display mt-1 text-3xl text-parchment sm:text-4xl">
                Straight From You to Our Owned &amp; Local Northeast Fleet
              </h3>

              {/* Direct Brass Path */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <span className="font-mono-tag rounded-full border border-brass/70 bg-parchment px-3.5 py-1.5 text-xs font-semibold text-forest">
                  You
                </span>
                <span
                  aria-hidden="true"
                  className="h-0.5 w-12 rounded-full bg-[#E2B459] sm:w-20"
                />
                <span className="font-mono-tag rounded-full border border-[#E2B459] bg-forest-secondary px-4 py-1.5 text-xs font-semibold text-parchment">
                  Pahadnama Direct Fleet · 6 Corridors
                </span>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-parchment/90">
                {DIRECT_PROOFS.map((proof) => (
                  <li key={proof} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E2B459] text-xs font-bold text-forest"
                    >
                      ✓
                    </span>
                    <span>{proof}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-brass/35 pt-5">
              <span className="font-mono-tag text-xs text-parchment/80">
                Dynamic Quote · ₹0 Due Today
              </span>
              <button
                type="button"
                onClick={onOpenQuickPlanner}
                className="min-h-12 cursor-pointer rounded-full bg-parchment px-6 py-3 text-xs font-semibold text-forest transition-opacity hover:opacity-90"
              >
                Build Your Direct Route →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
