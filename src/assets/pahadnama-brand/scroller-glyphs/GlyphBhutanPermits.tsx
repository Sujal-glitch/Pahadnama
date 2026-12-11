import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphBhutanPermits({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M4 20V8.5L12 4.5L20 8.5V20H4Z" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} strokeMiterlimit={BRAND_SVG.miterlimit} />
      <path d="M7 11.5H17M9 20V14.5H15V20" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
      <circle cx="12" cy="8.5" r="1.1" fill={BRAND_SVG.brass} />
    </svg>
  )
}
