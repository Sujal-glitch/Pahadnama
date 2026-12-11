import { BRAND_SVG } from '../grammar'
import type { SealProps } from '../types'

export function SealSetuLabsColophon({ size = 16, className = '', 'aria-hidden': ariaHidden = true }: SealProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden={ariaHidden} className={className}>
      <path d="M3.5 16.5C7 10 17 10 20.5 16.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <path d="M5.5 18.5H18.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} />
      <circle cx="12" cy="7.5" r="1.5" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
    </svg>
  )
}
