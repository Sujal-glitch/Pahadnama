import { TrioChachaSvg } from './TrioChachaSvg'
import { TrioPahadiHostSvg } from './TrioPahadiHostSvg'
import { TrioTaraSvg } from './TrioTaraSvg'

interface NavbarChroniclesTrioPeekProps {
  className?: string
}

/**
 * Compact horizontal SVG trio peeking cleanly over the top rim of the Navbar Chronicles pill.
 * Zero layout shift: outer wrapper is pointer-events-none so clicks always hit the Chronicles Link.
 */
export function NavbarChroniclesTrioPeek({ className = '' }: NavbarChroniclesTrioPeekProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -top-5 left-1/2 z-10 flex -translate-x-1/2 items-end -space-x-1.5 select-none ${className}`}
    >
      <span className="inline-block origin-bottom transition-transform duration-200 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-[4deg] group-focus-visible:-translate-y-1.5 group-focus-visible:-rotate-[4deg] motion-reduce:transition-none motion-reduce:transform-none">
        <TrioTaraSvg variant="bust" className="h-7 w-auto drop-shadow-[0_2px_3px_rgba(17,50,27,0.28)]" />
      </span>
      <span className="inline-block origin-bottom transition-transform duration-200 ease-out group-hover:-translate-y-2 group-focus-visible:-translate-y-2 motion-reduce:transition-none motion-reduce:transform-none">
        <TrioChachaSvg variant="bust" className="h-8 w-auto drop-shadow-[0_2px_3px_rgba(17,50,27,0.3)]" />
      </span>
      <span className="inline-block origin-bottom transition-transform duration-200 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[4deg] group-focus-visible:-translate-y-1.5 group-focus-visible:rotate-[4deg] motion-reduce:transition-none motion-reduce:transform-none">
        <TrioPahadiHostSvg variant="bust" className="h-8 w-auto drop-shadow-[0_2px_3px_rgba(17,50,27,0.3)]" />
      </span>
    </span>
  )
}
