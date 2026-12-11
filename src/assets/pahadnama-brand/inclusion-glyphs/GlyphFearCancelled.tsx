import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphFearCancelled({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <path d="M8.5 15.5L15.5 8.5" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
      <path d="M8.5 8.5L15.5 15.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
    </svg>
  )
}
