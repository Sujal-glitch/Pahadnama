import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphOwnHillSuv({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M2.5 15V9.5L5.5 7H16L18.5 10.5H21.5V15H19.5M15.5 15H8.5M4.5 15H2.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <circle cx="6.5" cy="15.5" r="2" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <circle cx="17.5" cy="15.5" r="2" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
      <path d="M7.5 4.5H14" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
    </svg>
  )
}
