import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NavbarChroniclesTrioPeek } from '../assets/trio'
import { BRAND } from '../data/siteConfig'

const NAV_LINKS = [
  { label: 'Atlas', to: '/atlas' },
  { label: 'Journeys', to: '/journeys' },
] as const

interface NavbarProps {
  onOpenScheduleCall?: () => void
}

export function Navbar({ onOpenScheduleCall: _onOpenScheduleCall }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileMenuOpen])

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-6 lg:top-5 lg:px-8">
      <div className="apple-glass-light mx-auto max-w-7xl rounded-full px-3 py-2 sm:px-5">
        <div className="flex min-h-12 items-center justify-between gap-3">
          {/* Left: Brand Logo + Tagline */}
          <Link
            to="/"
            aria-label={`${BRAND.name} home`}
            className="inline-flex min-h-11 min-w-0 items-center gap-2.5 text-forest transition-opacity duration-150 hover:opacity-85"
          >
            <img
              src={BRAND.assets.crestForestTransparent}
              alt="Pahadnama Journeys crest"
              width={44}
              height={23}
              className="h-8 w-auto shrink-0 object-contain sm:h-9"
            />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="font-display truncate text-lg font-normal text-forest sm:text-2xl">
                {BRAND.name}
              </span>
              <span className="hidden truncate text-[11px] font-medium text-forest-secondary xl:block">
                {BRAND.tagline}
              </span>
            </span>
          </Link>

          {/* Center: ONLY Atlas & Journeys */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive = location.pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex min-h-11 items-center px-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-forest underline decoration-brass decoration-2 underline-offset-4'
                      : 'text-forest-secondary hover:text-forest'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Right: ONLY 3 Buttons + 2 Interactive String-Hung Signboards */}
          <div className="hidden items-center gap-3 lg:flex">
            {/* 1. B2B Partner Desk + Two-Thread Hanging Signboard */}
            <div className="relative flex flex-col items-start">
              <Link
                to="/b2b"
                className="inline-flex min-h-11 items-center rounded-full border border-brass bg-parchment px-4 py-2 text-xs font-semibold whitespace-nowrap text-forest transition-colors duration-150 hover:bg-parchment-deep"
              >
                B2B Partner Desk
              </Link>

              <Link
                to="/b2b"
                aria-label="Confidential B2B Partner Club"
                className="group absolute top-full -left-10 hidden flex-col items-start xl:flex"
              >
                <div className="signboard-pendulum flex flex-col items-center transition-transform duration-300 ease-out">
                  {/* Two taut suspension strings */}
                  <div className="flex w-32 justify-between px-5" aria-hidden="true">
                    <span className="h-3 w-px bg-brass/80" />
                    <span className="h-3 w-px bg-brass/80" />
                  </div>
                  {/* Hanging wood/parchment signboard */}
                  <div className="relative rounded-[7px] border border-brass/85 bg-[#FAF6EE] px-3 py-1 shadow-[0_8px_18px_-8px_rgba(17,50,27,0.34)]">
                    <span
                      aria-hidden="true"
                      className="absolute top-1 left-1.5 size-1 rounded-full bg-brass"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-1 right-1.5 size-1 rounded-full bg-brass"
                    />
                    <span className="font-mono-tag block px-1 text-[10px] font-medium whitespace-nowrap text-brass-deep">
                      Confidential B2B · Partner Club
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            {/* 2. Chronicles Highlighted Forest Pill + Interactive SVG Trio Peek */}
            <Link
              to="/chronicles"
              className="group relative inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-4 py-2 text-xs font-semibold whitespace-nowrap text-parchment transition-opacity duration-150 hover:opacity-95"
            >
              <NavbarChroniclesTrioPeek />
              <span className="size-1.5 rounded-full bg-brass" aria-hidden="true" />
              <span>Chronicles</span>
            </Link>

            {/* 3. Guest Login + Two-Thread Hanging Signboard */}
            <div className="relative flex flex-col items-end">
              <Link
                to="/login"
                className="inline-flex min-h-11 items-center rounded-full border border-hairline bg-parchment-deep/80 px-4 py-2 text-xs font-semibold whitespace-nowrap text-forest transition-colors duration-150 hover:border-brass hover:bg-parchment"
              >
                Guest Login
              </Link>

              <Link
                to="/login"
                aria-label="Create Your Own Pahadnama E-Book Launching Soon"
                className="group absolute top-full -right-2 hidden flex-col items-end xl:flex"
              >
                <div className="signboard-pendulum flex flex-col items-center transition-transform duration-300 ease-out">
                  {/* Two taut suspension strings */}
                  <div className="flex w-36 justify-between px-6" aria-hidden="true">
                    <span className="h-3 w-px bg-brass/80" />
                    <span className="h-3 w-px bg-brass/80" />
                  </div>
                  {/* Hanging parchment signboard */}
                  <div className="relative w-[198px] rounded-[7px] border border-brass/80 bg-[#FAF6EE] px-2.5 py-1 text-center shadow-[0_8px_18px_-8px_rgba(17,50,27,0.34)]">
                    <span
                      aria-hidden="true"
                      className="absolute top-1 left-1.5 size-1 rounded-full bg-brass"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-1 right-1.5 size-1 rounded-full bg-brass"
                    />
                    <span className="font-mono-tag block text-[10px] leading-tight font-medium text-forest">
                      Create Your Pahadnama E-Book
                      <span className="block text-brass-deep">Launching Soon</span>
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-parchment px-3.5 py-2 text-sm font-medium text-forest lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="mx-auto mt-2 max-w-7xl rounded-[10px] border border-hairline bg-parchment p-4 shadow-lg lg:hidden"
        >
          <p className="mb-3 text-xs font-medium text-forest-secondary">{BRAND.tagline}</p>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 w-full items-center justify-between border-b border-hairline/70 py-2 text-sm font-medium text-forest-secondary hover:text-forest"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-xs text-brass-deep">
                  Open
                </span>
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-3 gap-2 pt-1">
              <Link
                to="/b2b"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-brass bg-parchment px-3 py-2 text-xs font-semibold text-forest"
              >
                B2B Desk
              </Link>
              <Link
                to="/chronicles"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-forest px-3 py-2 text-xs font-semibold text-parchment"
              >
                Chronicles
              </Link>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-hairline bg-parchment-deep px-3 py-2 text-xs font-semibold text-forest"
              >
                Guest Login
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
