import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function FleetSmallCab({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M3 15.5V12.5L6.5 8.5H14.5L17.5 12H20.5V15.5H19M15 15.5H9M5 15.5H3" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <circle cx="7" cy="16" r="2" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <circle cx="17" cy="16" r="2" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
      <path d="M7.5 11.5H15.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
    </svg>
  )
}
