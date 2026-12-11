import type { ReactNode } from 'react'

interface FrameBrassCornersProps {
  children: ReactNode
  className?: string
}

export function FrameBrassCorners({ children, className = '' }: FrameBrassCornersProps) {
  return (
    <div className={`relative ${className}`}>
      <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 size-3 border-t-[1.5px] border-l-[1.5px] border-brass" />
      <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 size-3 border-t-[1.5px] border-r-[1.5px] border-brass" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 size-3 border-b-[1.5px] border-l-[1.5px] border-brass" />
      <span aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 size-3 border-r-[1.5px] border-b-[1.5px] border-brass" />
      {children}
    </div>
  )
}
