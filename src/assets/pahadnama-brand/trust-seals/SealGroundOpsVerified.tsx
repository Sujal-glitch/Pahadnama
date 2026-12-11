import { BRAND_SVG } from '../grammar'
import type { SealProps } from '../types'

export function SealGroundOpsVerified({ size = 96, className = '', 'aria-hidden': ariaHidden = true }: SealProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden={ariaHidden} className={className} style={{ transform: 'rotate(-6deg)' }}>
      <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <circle cx="48" cy="48" r="35" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} strokeDasharray="3 2" />
      <path d="M30 53L41 37L48 46L55 39L66 53H30Z" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <text x="48" y="25" textAnchor="middle" fill="currentColor" fontSize="6.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
        GROUND OPS
      </text>
      <text x="48" y="72" textAnchor="middle" fill="currentColor" fontSize="6.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
        OWN FLEET
      </text>
    </svg>
  )
}
