import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphEasyPay({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M5.5 3.5H18.5V20.5L15.5 18.5L12 20.5L8.5 18.5L5.5 20.5V3.5Z" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} strokeMiterlimit={BRAND_SVG.miterlimit} />
      <path d="M8.5 9H15.5M8.5 12.5H13" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
      <circle cx="15" cy="14" r="1.25" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
    </svg>
  )
}
