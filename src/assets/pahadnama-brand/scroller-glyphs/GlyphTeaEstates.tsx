import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphTeaEstates({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M2.5 18.5C6.5 14.5 11.5 14.5 15.5 18.5M8.5 15.5C12.5 11.5 17.5 11.5 21.5 15.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <path d="M3 20.5H21" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
      <circle cx="6.5" cy="7.5" r="2" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
    </svg>
  )
}
