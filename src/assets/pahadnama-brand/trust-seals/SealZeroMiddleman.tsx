import { BRAND_SVG } from '../grammar'
import type { SealProps } from '../types'

export function SealZeroMiddleman({ size = 96, className = '', 'aria-hidden': ariaHidden = true }: SealProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden={ariaHidden} className={className} style={{ transform: 'rotate(-6deg)' }}>
      <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <circle cx="48" cy="48" r="35" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
      <path d="M33 48H63" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
      <circle cx="33" cy="48" r="3" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <circle cx="63" cy="48" r="3" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <text x="48" y="26" textAnchor="middle" fill="currentColor" fontSize="6.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.1">
        DIRECT DESK
      </text>
      <text x="48" y="72" textAnchor="middle" fill="currentColor" fontSize="6.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.1">
        NO BROKERS
      </text>
    </svg>
  )
}
