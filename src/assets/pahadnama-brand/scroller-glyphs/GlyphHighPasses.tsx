import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphHighPasses({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M2.5 19.5L8.5 7.5L13.5 16L16.5 11.5L21.5 19.5H2.5Z" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} strokeMiterlimit={BRAND_SVG.miterlimit} />
      <path d="M5.5 19.5L9.5 13.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
      <circle cx="8.5" cy="5" r="1.2" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
    </svg>
  )
}
