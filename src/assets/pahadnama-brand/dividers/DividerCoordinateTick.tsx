import { BRAND_SVG } from '../grammar'
import type { DividerProps } from '../types'

export function DividerCoordinateTick({ className = '' }: DividerProps) {
  return (
    <div aria-hidden="true" className={`flex w-full items-center ${className}`}>
      <svg viewBox="0 0 400 12" fill="none" className="h-3 w-full text-hairline">
        <line x1="0" y1="6" x2="188" y2="6" stroke="currentColor" strokeWidth="1" />
        <line x1="212" y1="6" x2="400" y2="6" stroke="currentColor" strokeWidth="1" />
        <line x1="200" y1="1" x2="200" y2="11" stroke={BRAND_SVG.brass} strokeWidth="1.25" />
      </svg>
    </div>
  )
}
