import { SEASONS, type SeasonId, type SeasonMood } from '../data/siteConfig'

interface SeasonSwitcherProps {
  activeSeason: SeasonMood
  isPending: boolean
  onSelectSeason: (season: SeasonId) => void
}

export function SeasonSwitcher({
  activeSeason,
  isPending,
  onSelectSeason,
}: SeasonSwitcherProps) {
  return (
    <div
      aria-label="Mountain season mood switcher"
      className="mt-8 flex flex-col gap-3 border-t border-parchment/25 pt-5 lg:flex-row lg:items-center lg:justify-between"
    >
      <div
        role="group"
        aria-label="Choose mountain season mood"
        className="apple-glass-dark inline-flex max-w-full flex-wrap items-center gap-1 rounded-full p-1.5"
      >
        {SEASONS.map((season) => {
          const isSelected = season.id === activeSeason.id
          return (
            <button
              key={season.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectSeason(season.id)}
              className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-150 sm:text-sm ${
                isSelected
                  ? 'bg-parchment font-semibold text-forest shadow-xs'
                  : 'text-parchment/90 hover:text-parchment'
              }`}
            >
              {season.label}
            </button>
          )
        })}
      </div>

      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-parchment/90">
        <span className="font-mono-tag rounded border border-brass/70 bg-forest/80 px-2.5 py-0.5 text-xs text-parchment">
          {activeSeason.months}
        </span>
        <span>{activeSeason.heroSubline}</span>
        {isPending && (
          <span className="sr-only" aria-live="polite">
            Updating seasonal mood
          </span>
        )}
      </p>
    </div>
  )
}
