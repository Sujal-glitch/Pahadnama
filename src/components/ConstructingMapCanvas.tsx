import { m, useReducedMotion } from 'motion/react'
import { useMemo } from 'react'
import {
  GATEWAYS,
  MAP_STOPS,
  type GatewayId,
  type MapRegionId,
  type MapStopNode,
} from '../data/builderRoutes'

interface ConstructingMapCanvasProps {
  gatewayId: GatewayId
  selectedStopIds: readonly string[]
  activeRegionFilter: MapRegionId | 'All'
  onToggleStop: (stopId: string) => void
}

const GATEWAY_ANCHORS: Record<GatewayId, { x: number; y: number; short: string }> = {
  ixb: { x: 136, y: 344, short: 'IXB Bagdogra' },
  njp: { x: 162, y: 356, short: 'NJP Rail' },
  siliguri: { x: 188, y: 338, short: 'Siliguri' },
  gau: { x: 540, y: 194, short: 'GAU Guwahati' },
  jaigaon: { x: 344, y: 304, short: 'Jaigaon Gate' },
  panitanki: { x: 74, y: 356, short: 'Panitanki' },
}

export function ConstructingMapCanvas({
  gatewayId,
  selectedStopIds,
  activeRegionFilter,
  onToggleStop,
}: ConstructingMapCanvasProps) {
  const shouldReduceMotion = useReducedMotion()
  const gatewayAnchor = GATEWAY_ANCHORS[gatewayId]
  const gatewayMeta = GATEWAYS.find((g) => g.id === gatewayId) ?? GATEWAYS[0]

  const selectedSet = useMemo(() => new Set(selectedStopIds), [selectedStopIds])

  const visibleStops = useMemo(() => {
    if (activeRegionFilter === 'All') return MAP_STOPS
    return MAP_STOPS.filter((stop) => stop.region === activeRegionFilter)
  }, [activeRegionFilter])

  const selectedStops = useMemo(
    () =>
      selectedStopIds
        .map((id) => MAP_STOPS.find((stop) => stop.id === id))
        .filter((stop): stop is MapStopNode => Boolean(stop)),
    [selectedStopIds]
  )

  const roadSegments = useMemo(() => {
    if (selectedStops.length === 0) return []
    const segments: { key: string; d: string }[] = []

    const hasChungthang = selectedSet.has('chungthang')
    const chungthangNode = MAP_STOPS.find((s) => s.id === 'chungthang')

    let prevX = gatewayAnchor.x
    let prevY = gatewayAnchor.y

    selectedStops.forEach((stop) => {
      if (stop.branchGroup && chungthangNode && hasChungthang) {
        segments.push({
          key: `fork-${chungthangNode.id}-${stop.id}`,
          d: `M ${chungthangNode.x} ${chungthangNode.y} Q ${(chungthangNode.x + stop.x) / 2} ${(chungthangNode.y + stop.y) / 2 - 14} ${stop.x} ${stop.y}`,
        })
        prevX = chungthangNode.x
        prevY = chungthangNode.y
        return
      }

      segments.push({
        key: `leg-${stop.id}-${prevX}-${prevY}`,
        d: `M ${prevX} ${prevY} Q ${(prevX + stop.x) / 2} ${(prevY + stop.y) / 2 - 18} ${stop.x} ${stop.y}`,
      })
      prevX = stop.x
      prevY = stop.y
    })

    return segments
  }, [gatewayAnchor.x, gatewayAnchor.y, selectedSet, selectedStops])

  return (
    <div className="relative overflow-hidden rounded-[8px] border border-hairline bg-parchment">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-parchment-deep/65 px-4 py-2.5">
        <span className="font-mono-tag text-xs text-forest">
          Tap destinations to construct your mountain road map
        </span>
        <span className="font-mono-tag text-xs text-brass-deep">
          {selectedStops.length} {selectedStops.length === 1 ? 'stop' : 'stops'} connected · Start: {gatewayMeta.label}
        </span>
      </div>

      <div className="relative aspect-[760/390] w-full overflow-hidden">
        <svg
          viewBox="0 0 760 390"
          aria-hidden="true"
          className="h-full w-full select-none"
        >
          <path d="M20 310 Q 170 230 340 265 T 730 160" fill="none" stroke="#D8D0C0" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M30 220 Q 210 120 400 185 T 740 85" fill="none" stroke="#D8D0C0" strokeWidth="1" />
          <path d="M60 115 Q 250 35 450 95 T 710 45" fill="none" stroke="#D8D0C0" strokeWidth="0.8" strokeDasharray="2 4" />

          <text x="58" y="42" fill="#8F651D" fontSize="10" fontFamily="JetBrains Mono, monospace">
            NEPAL · DARJEELING · SIKKIM
          </text>
          <text x="348" y="42" fill="#8F651D" fontSize="10" fontFamily="JetBrains Mono, monospace">
            BHUTAN OVERLAND
          </text>
          <text x="542" y="42" fill="#8F651D" fontSize="10" fontFamily="JetBrains Mono, monospace">
            MEGHALAYA · ARUNACHAL
          </text>

          <line x1="212" y1="226" x2="212" y2="274" stroke="#8F651D" strokeWidth="1" strokeDasharray="3 2" />
          <text x="190" y="286" fill="#8F651D" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            RANGPO SWAP
          </text>

          <path
            d="M136 344 L118 252 L178 244 L242 212 L242 146 L200 72 M242 146 L292 78 M242 212 L286 256 M178 244 L374 254 L422 158 M540 194 L552 266 L598 326 M540 194 L682 112 M118 252 L56 318"
            fill="none"
            stroke="#D8D0C0"
            strokeWidth="1.2"
          />

          {roadSegments.map((seg) => (
            <m.path
              key={seg.key}
              d={seg.d}
              fill="none"
              stroke="#B8862D"
              strokeWidth="2.6"
              strokeLinecap="round"
              initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}

          <circle cx={gatewayAnchor.x} cy={gatewayAnchor.y} r="7" fill="#11321B" stroke="#B8862D" strokeWidth="2" />
          <text
            x={gatewayAnchor.x + 12}
            y={gatewayAnchor.y + 4}
            fill="#11321B"
            fontSize="10"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            START: {gatewayAnchor.short}
          </text>
        </svg>

        {/* Native accessible button pins layered cleanly over the SVG canvas */}
        <div className="pointer-events-none absolute inset-0">
          {visibleStops.map((stop) => {
            const orderIdx = selectedStopIds.indexOf(stop.id)
            const isSelected = orderIdx !== -1
            const leftPct = (stop.x / 760) * 100
            const topPct = (stop.y / 390) * 100

            return (
              <button
                key={stop.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${isSelected ? 'Remove' : 'Add'} ${stop.name} (${stop.region})`}
                onClick={() => onToggleStop(stop.id)}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className="pointer-events-auto absolute inline-flex min-h-8 min-w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-1 rounded-full px-1 py-0.5 transition-transform duration-150 hover:scale-105"
              >
                <span
                  className={`inline-flex size-4 shrink-0 items-center justify-center rounded-full border text-xs font-bold sm:size-5 ${
                    isSelected
                      ? 'border-brass bg-forest text-parchment'
                      : 'border-forest-secondary bg-parchment text-forest'
                  }`}
                >
                  {isSelected ? orderIdx + 1 : ''}
                </span>
                <span
                  className={`hidden rounded px-1.5 py-0.5 text-xs leading-none font-medium whitespace-nowrap md:inline-block ${
                    isSelected
                      ? 'bg-forest text-parchment'
                      : 'border border-hairline/80 bg-parchment/95 text-forest'
                  }`}
                >
                  {stop.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
