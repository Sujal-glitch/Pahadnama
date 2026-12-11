import { BRAND_SVG } from '../grammar'
import type { RouteCardProps } from '../types'

export function RouteCardMeghalayaRivers({ className = '' }: RouteCardProps) {
  return (
    <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Meghalaya Shillong Sohra Nongriat Dawki route diagram" className={`h-full w-full bg-[#FAF6EE] text-[#11321B] ${className}`}>
      <rect x="6" y="6" width="308" height="188" rx="6" stroke="#D8D0C0" strokeWidth="1" />
      <path d="M28 150L94 94L162 84L224 128L288 144" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="28" cy="150" r="3" fill="currentColor" />
      <circle cx="94" cy="94" r="3" fill="currentColor" />
      <circle cx="162" cy="84" r="3.5" fill={BRAND_SVG.brass} />
      <circle cx="224" cy="128" r="3" fill={BRAND_SVG.brass} />
      <circle cx="288" cy="144" r="3" fill="currentColor" />
      <text x="22" y="168" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">GAU</text>
      <text x="72" y="80" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">SHILLONG (~100 KM)</text>
      <text x="148" y="68" fill="#8F651D" fontSize="8" fontFamily="JetBrains Mono, monospace">SOHRA</text>
      <text x="196" y="148" fill="#8F651D" fontSize="8" fontFamily="JetBrains Mono, monospace">NONGRIAT · DAWKI</text>
    </svg>
  )
}
