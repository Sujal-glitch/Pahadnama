import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphFamilyStays({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M3 11.5L12 4.5L21 11.5M5.5 10.5V19.5H18.5V10.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} strokeMiterlimit={BRAND_SVG.miterlimit} />
      <path d="M9.5 19.5V14H14.5V19.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
      <circle cx="12" cy="9.5" r="1" fill={BRAND_SVG.brass} />
    </svg>
  )
}
