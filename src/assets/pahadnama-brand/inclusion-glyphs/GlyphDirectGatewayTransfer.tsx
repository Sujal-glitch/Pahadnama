import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphDirectGatewayTransfer({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M3.5 7.5V16.5M20.5 7.5V16.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <path d="M6.5 12H17.5M14.5 9L17.5 12L14.5 15" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <path d="M6.5 17.5H17.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
    </svg>
  )
}
