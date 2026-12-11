import { Link, useLocation } from 'react-router-dom'
import { TrioChachaSvg, TrioPahadiHostSvg, TrioTaraSvg } from '../assets/trio'
import { BRAND } from '../data/siteConfig'

const DOCK_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Atlas', to: '/atlas' },
  { label: 'Journeys', to: '/journeys' },
  { label: 'Chronicles', to: '/chronicles' },
  { label: 'Quest', to: '/quest' },
] as const

function DockIcon({ to, active }: { to: string; active: boolean }) {
  const stroke = active ? '#11321B' : '#1F4E3D'
  const accent = '#B8862D'
  switch (to) {
    case '/':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 11L12 4L20 11V20H14.5V14.5H9.5V20H4V11Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="miter" />
          <circle cx="12" cy="10" r="1.5" fill={accent} />
        </svg>
      )
    case '/atlas':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 6L9 4L15 6L21 4V18L15 20L9 18L3 20V6Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="miter" />
          <circle cx="15" cy="11" r="2" fill={accent} />
        </svg>
      )
    case '/journeys':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 18L9 8L13.5 14L17 9.5L21 18H3Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="miter" />
          <circle cx="17" cy="6" r="1.8" fill={accent} />
        </svg>
      )
    case '/chronicles':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 4H17C18.1 4 19 4.9 19 6V20H7C5.9 20 5 19.1 5 18V4Z" stroke={stroke} strokeWidth="1.5" />
          <line x1="8" y1="9" x2="15" y2="9" stroke={accent} strokeWidth="1.5" />
          <line x1="8" y1="13" x2="14" y2="13" stroke={stroke} strokeWidth="1.2" />
        </svg>
      )
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon points="12,3 14.8,8.8 21,9.6 16.5,14 17.6,20.2 12,17.2 6.4,20.2 7.5,14 3,9.6 9.2,8.8" stroke={stroke} strokeWidth="1.5" strokeLinejoin="miter" />
          <circle cx="12" cy="12" r="2" fill={accent} />
        </svg>
      )
  }
}

export function MobileAppTopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-parchment/96 px-3 py-2">
      <div className="flex min-h-11 items-center justify-between gap-1.5">
        <Link to="/" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-forest">
          <img
            src={BRAND.assets.crestForestTransparent}
            alt="Pahadnama Journeys crest"
            width={34}
            height={18}
            className="h-5 w-auto shrink-0 object-contain"
          />
          <span className="font-display text-base font-normal whitespace-nowrap text-forest">
            {BRAND.shortName}
          </span>
        </Link>

        {/* Compact 3-button corporate header without truncation */}
        <div className="flex shrink-0 items-center gap-1">
          <Link
            to="/b2b"
            className="inline-flex min-h-10 items-center rounded-full border border-brass bg-parchment px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-forest"
          >
            B2B
          </Link>
          <Link
            to="/chronicles"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-forest px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-parchment"
          >
            <span className="flex items-end -space-x-1" aria-hidden="true">
              <TrioTaraSvg variant="bust" className="h-4 w-auto" />
              <TrioChachaSvg variant="bust" className="h-4 w-auto" />
              <TrioPahadiHostSvg variant="bust" className="h-4 w-auto" />
            </span>
            <span>Chronicles</span>
          </Link>
          <Link
            to="/login"
            className="inline-flex min-h-10 items-center rounded-full border border-hairline bg-parchment-deep px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-forest"
          >
            Login
          </Link>
        </div>
      </div>

      {/* Tactile Mobile Hanging Signboard Strip (non-truncating) */}
      <div className="mt-1.5 flex items-center justify-between gap-2 border-t border-hairline/70 pt-1.5">
        <Link
          to="/b2b"
          className="font-mono-tag text-[10px] font-medium whitespace-nowrap text-brass-deep"
        >
          Confidential B2B · Partner Club →
        </Link>
        <Link
          to="/login"
          className="font-mono-tag text-[10px] font-medium whitespace-nowrap text-forest-secondary"
        >
          E-Book · Launching Soon
        </Link>
      </div>
    </header>
  )
}

export function MobileAppBottomDock() {
  const location = useLocation()
  return (
    <nav
      aria-label="Mobile app bottom navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-parchment/97 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <ul className="grid grid-cols-5 gap-1">
        {DOCK_ITEMS.map((item) => {
          const isActive =
            item.to === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.to)
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-[10px] px-1 py-1 text-[11px] font-medium transition-colors duration-150 ${
                  isActive ? 'bg-parchment-deep font-semibold text-forest' : 'text-forest-secondary'
                }`}
              >
                <DockIcon to={item.to} active={isActive} />
                <span className="truncate">{item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
