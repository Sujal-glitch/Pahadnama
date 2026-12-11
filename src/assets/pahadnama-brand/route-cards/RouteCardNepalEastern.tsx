import { BRAND_SVG } from '../grammar'
import type { RouteCardProps } from '../types'

export function RouteCardNepalEastern({ className = '' }: RouteCardProps) {
  return (
    <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Siliguri Panitanki Kakarbhitta Kathmandu Pokhara route diagram" className={`h-full w-full bg-[#FAF6EE] text-[#11321B] ${className}`}>
      <rect x="6" y="6" width="308" height="188" rx="6" stroke="#D8D0C0" strokeWidth="1" />
      <path d="M28 152L108 134L198 92L286 108" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="28" cy="152" r="3" fill="currentColor" />
      <circle cx="108" cy="134" r="3.5" fill={BRAND_SVG.brass} />
      <circle cx="198" cy="92" r="3" fill="currentColor" />
      <circle cx="286" cy="108" r="3" fill={BRAND_SVG.brass} />
      <text x="20" y="172" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">SILIGURI</text>
      <text x="78" y="120" fill="#8F651D" fontSize="8" fontFamily="JetBrains Mono, monospace">KAKARBHITTA</text>
      <text x="172" y="78" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">KATHMANDU</text>
      <text x="242" y="128" fill="#8F651D" fontSize="8" fontFamily="JetBrains Mono, monospace">POKHARA</text>
    </svg>
  )
}
