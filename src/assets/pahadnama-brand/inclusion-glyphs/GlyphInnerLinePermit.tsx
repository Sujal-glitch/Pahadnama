import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphInnerLinePermit({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <rect x="4.5" y="3.5" width="15" height="17" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <path d="M7.5 8H16.5M7.5 11.5H13.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
      <circle cx="14.5" cy="15.5" r="2.2" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
    </svg>
  )
}
