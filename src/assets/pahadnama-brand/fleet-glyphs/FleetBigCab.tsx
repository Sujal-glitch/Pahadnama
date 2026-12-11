import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function FleetBigCab({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M2.5 15.5V10.5L5.5 7H16.5L19.5 11H21.5V15.5H19.5M15.5 15.5H8.5M4.5 15.5H2.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <circle cx="6.5" cy="16" r="2" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <circle cx="17.5" cy="16" r="2" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
      <path d="M6.5 10.5H17M11.5 7.5V10.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
    </svg>
  )
}
