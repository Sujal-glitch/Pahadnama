import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphBalconyValleyView({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M3 16.5L8.5 9.5L13.5 14L17 10.5L21 16.5M3 19.5H21" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <path d="M6 19.5V16.5M12 19.5V16.5M18 19.5V16.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
      <circle cx="16.5" cy="6" r="1.5" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
    </svg>
  )
}
