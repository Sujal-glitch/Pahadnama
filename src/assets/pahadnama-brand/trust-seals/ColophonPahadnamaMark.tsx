import { BRAND_SVG } from '../grammar'
import type { SealProps } from '../types'

export function ColophonPahadnamaMark({ size = 28, className = '', 'aria-hidden': ariaHidden = true }: SealProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden={ariaHidden} className={className}>
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <path d="M5.5 21.5L11.5 11.5L16 17.5L20 12.5L26.5 21.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} strokeLinejoin={BRAND_SVG.linejoin} />
      <circle cx="16" cy="7.5" r="1.4" fill={BRAND_SVG.brass} />
    </svg>
  )
}
