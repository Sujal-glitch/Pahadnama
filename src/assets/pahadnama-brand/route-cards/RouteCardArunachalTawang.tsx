import { BRAND_SVG } from '../grammar'
import type { RouteCardProps } from '../types'

export function RouteCardArunachalTawang({ className = '' }: RouteCardProps) {
  return (
    <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Arunachal Dirang Sela Pass Tawang elevation diagram" className={`h-full w-full bg-[#FAF6EE] text-[#11321B] ${className}`}>
      <rect x="6" y="6" width="308" height="188" rx="6" stroke="#D8D0C0" strokeWidth="1" />
      <path d="M28 158L94 128L154 102L218 44L286 76" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="28" cy="158" r="3" fill="currentColor" />
      <circle cx="94" cy="128" r="3" fill="currentColor" />
      <circle cx="154" cy="102" r="3" fill="currentColor" />
      <circle cx="218" cy="44" r="3.5" fill={BRAND_SVG.brass} />
      <circle cx="286" cy="76" r="3" fill={BRAND_SVG.brass} />
      <text x="22" y="174" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">GAU · ILP GATE</text>
      <text x="134" y="120" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">DIRANG</text>
      <text x="192" y="32" fill="#8F651D" fontSize="8" fontFamily="JetBrains Mono, monospace">SELA PASS</text>
      <text x="250" y="96" fill="#8F651D" fontSize="8" fontFamily="JetBrains Mono, monospace">TAWANG</text>
    </svg>
  )
}
