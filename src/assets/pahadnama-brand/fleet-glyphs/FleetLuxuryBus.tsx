import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function FleetLuxuryBus({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M2.5 16V7.5L4.5 6H18.5L21.5 10.5V16H19.5M15.5 16H8.5M4.5 16H2.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <circle cx="6.5" cy="16.5" r="2" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <circle cx="17.5" cy="16.5" r="2" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
      <path d="M5 9.5H18.5M9 9.5V12.5M13.5 9.5V12.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
    </svg>
  )
}
