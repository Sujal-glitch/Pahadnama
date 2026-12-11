import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ADVISORIES } from '../data/advisories'

const LIVE_ALERTS = ADVISORIES.slice(0, 8)

export function BelowHeroStrip() {
  const [paused, setPaused] = useState(false)

  return (
    <section
      aria-label="Live road and permit advisory"
      className="border-t border-hairline/80 bg-parchment-deep/65 py-4 text-forest"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="advisory-marquee apple-glass-light flex flex-col gap-3 rounded-full px-4 py-2 sm:flex-row sm:items-center sm:justify-between"
          data-paused={paused}
        >
          <div className="flex shrink-0 items-center gap-2">
            <span className="size-2 rounded-full bg-brass" aria-hidden="true" />
            <span className="font-mono-tag text-xs font-semibold whitespace-nowrap text-forest">
              LIVE ROAD &amp; PERMIT ADVISORY
            </span>
          </div>

          <div
            className="min-w-0 flex-1 overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
            }}
          >
            <div className="advisory-marquee-track">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  aria-hidden={dupIdx === 1}
                  className={`flex shrink-0 items-center gap-8 pr-8 text-xs font-medium text-forest-secondary ${
                    dupIdx === 1 ? 'advisory-marquee-duplicate' : ''
                  }`}
                >
                  {LIVE_ALERTS.map((alert) => (
                    <span key={`${dupIdx}-${alert}`} className="inline-flex items-center gap-2 whitespace-nowrap">
                      <span className="size-1 rounded-full bg-brass" aria-hidden="true" />
                      <span>{alert}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              className="min-h-9 cursor-pointer rounded-full border border-hairline bg-parchment px-3 text-[11px] font-semibold text-forest-secondary hover:border-brass hover:text-forest"
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
            <Link
              to="/faq"
              className="inline-flex min-h-9 items-center rounded-full bg-forest px-3.5 text-[11px] font-semibold whitespace-nowrap text-parchment hover:opacity-90"
            >
              100+ Permit Rules →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
