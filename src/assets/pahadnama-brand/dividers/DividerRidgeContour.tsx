import { BRAND_SVG } from '../grammar'
import type { DividerProps } from '../types'

export function DividerRidgeContour({ className = '' }: DividerProps) {
  return (
    <div aria-hidden="true" className={`mx-auto flex w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8 ${className}`}>
      <svg viewBox="0 0 1200 28" fill="none" className="h-7 w-full text-hairline">
        <path d="M0 22H470L515 11L555 20L600 5L645 19L690 12L735 22H1200" stroke="currentColor" strokeWidth="1" />
        <circle cx="600" cy="5" r="2.2" fill={BRAND_SVG.brass} />
      </svg>
    </div>
  )
}
