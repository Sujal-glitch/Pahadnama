import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function ChevronRouteHop({ size = 16, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M3 8H11.5M9 5L12 8L9 11" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} strokeMiterlimit={BRAND_SVG.miterlimit} />
    </svg>
  )
}
