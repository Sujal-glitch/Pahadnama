import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphAcclimatizedPace({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M3 18.5H8V14.5H13V10.5H18V6.5H21" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <path d="M3 20.5H21" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
      <circle cx="18" cy="6.5" r="1.4" fill={BRAND_SVG.brass} />
    </svg>
  )
}
