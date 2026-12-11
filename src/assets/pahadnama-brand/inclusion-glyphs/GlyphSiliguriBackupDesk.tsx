import { BRAND_SVG } from '../grammar'
import type { GlyphProps } from '../types'

export function GlyphSiliguriBackupDesk({ size = 24, className = '', 'aria-hidden': ariaHidden = true }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox={BRAND_SVG.viewBox} fill="none" aria-hidden={ariaHidden} className={className}>
      <circle cx="6.5" cy="8.5" r="2.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <circle cx="17.5" cy="8.5" r="2.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokePrimary} />
      <path d="M9 12.5H15M4 19.5V16H9V19.5M15 19.5V16H20V19.5" stroke="currentColor" strokeWidth={BRAND_SVG.strokeSecondary} strokeOpacity={BRAND_SVG.secondaryOpacity} strokeLinejoin={BRAND_SVG.linejoin} />
      <line x1="9.5" y1="8.5" x2="14.5" y2="8.5" stroke={BRAND_SVG.brass} strokeWidth={BRAND_SVG.strokePrimary} />
    </svg>
  )
}
