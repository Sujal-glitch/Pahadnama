import { BRAND_SVG } from '../grammar'
import type { RouteCardProps } from '../types'

export function RouteCardBhutanOverland({ className = '' }: RouteCardProps) {
  return (
    <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Bhutan overland border to Paro elevation diagram" className={`h-full w-full bg-[#FAF6EE] text-[#11321B] ${className}`}>
      <rect x="6" y="6" width="308" height="188" rx="6" stroke="#D8D0C0" strokeWidth="1" />
      <path d="M28 160L84 138L142 88L192 54L240 112L290 76" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="84" cy="138" r="3" fill={BRAND_SVG.brass} />
      <circle cx="142" cy="88" r="3" fill="currentColor" />
      <circle cx="192" cy="54" r="3.5" fill={BRAND_SVG.brass} />
      <circle cx="240" cy="112" r="3" fill="currentColor" />
      <circle cx="290" cy="76" r="3" fill="currentColor" />
      <text x="22" y="176" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">JAIGAON/PHUENTSHOLING</text>
      <text x="166" y="42" fill="#8F651D" fontSize="8" fontFamily="JetBrains Mono, monospace">DOCHULA</text>
      <text x="222" y="130" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">PUNAKHA</text>
      <text x="262" y="64" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">PARO</text>
    </svg>
  )
}
