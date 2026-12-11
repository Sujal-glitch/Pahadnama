import { BRAND_SVG } from '../grammar'
import type { RouteCardProps } from '../types'

export function RouteCardNorthSikkim({ className = '' }: RouteCardProps) {
  return (
    <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="North Sikkim Chungthang Y-fork elevation route diagram" className={`h-full w-full bg-[#FAF6EE] text-[#11321B] ${className}`}>
      <rect x="6" y="6" width="308" height="188" rx="6" stroke="#D8D0C0" strokeWidth="1" />
      <path d="M28 154L92 126L152 104L212 46L284 42" stroke="currentColor" strokeWidth="1.35" />
      <path d="M152 104L224 88L286 68" stroke={BRAND_SVG.brass} strokeWidth="1.35" strokeDasharray="4 3" />
      <circle cx="28" cy="154" r="3" fill="currentColor" />
      <circle cx="92" cy="126" r="3" fill="currentColor" />
      <circle cx="152" cy="104" r="3.5" fill={BRAND_SVG.brass} />
      <circle cx="284" cy="42" r="3" fill="currentColor" />
      <circle cx="286" cy="68" r="3" fill={BRAND_SVG.brass} />
      <text x="24" y="172" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">IXB/GTK</text>
      <text x="122" y="122" fill="#8F651D" fontSize="8" fontFamily="JetBrains Mono, monospace">CHUNGTHANG Y-FORK</text>
      <text x="208" y="34" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">LACHEN · 17,800 FT</text>
      <text x="202" y="106" fill="#8F651D" fontSize="8" fontFamily="JetBrains Mono, monospace">LACHUNG · 11,693 FT</text>
    </svg>
  )
}
