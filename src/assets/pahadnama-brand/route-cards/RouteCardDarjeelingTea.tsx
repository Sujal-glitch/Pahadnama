import { BRAND_SVG } from '../grammar'
import type { RouteCardProps } from '../types'

export function RouteCardDarjeelingTea({ className = '' }: RouteCardProps) {
  return (
    <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Darjeeling tea hills and Sandakphu ridge elevation diagram" className={`h-full w-full bg-[#FAF6EE] text-[#11321B] ${className}`}>
      <rect x="6" y="6" width="308" height="188" rx="6" stroke="#D8D0C0" strokeWidth="1" />
      <path d="M28 158L88 122L152 84L218 46L288 94" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="28" cy="158" r="3" fill="currentColor" />
      <circle cx="88" cy="122" r="3" fill="currentColor" />
      <circle cx="152" cy="84" r="3" fill={BRAND_SVG.brass} />
      <circle cx="218" cy="46" r="3.5" fill={BRAND_SVG.brass} />
      <circle cx="288" cy="94" r="3" fill="currentColor" />
      <text x="24" y="174" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">IXB/NJP</text>
      <text x="116" y="72" fill="#8F651D" fontSize="8" fontFamily="JetBrains Mono, monospace">MANEBHANJAN</text>
      <text x="192" y="34" fill="#8F651D" fontSize="8" fontFamily="JetBrains Mono, monospace">SANDAKPHU</text>
      <text x="236" y="112" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">DARJEELING</text>
    </svg>
  )
}
