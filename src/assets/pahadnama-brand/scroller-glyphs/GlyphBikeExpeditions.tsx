import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphBikeExpeditions({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <circle cx="6.5" cy="16.5" r="3.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <circle cx="17.5" cy="16.5" r="3.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <path d="M6.5 16.5L10.5 10.5H14.5L17.5 16.5M12.5 7.5H15.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} strokeLinejoin={BRAND_SVG.linejoin} />
      <circle cx="17.5" cy="16.5" r="1" fill={BRAND_SVG.brass} />
    </svg>
  )
}
