import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphBukhariWarmStay({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M7.5 19.5V10.5H16.5V19.5H7.5ZM12 10.5V3.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <path d="M5.5 19.5H18.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
      <circle cx="12" cy="15" r="1.75" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
    </svg>
  )
}
