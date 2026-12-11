import { Link } from 'react-router-dom'
import { BRAND, buildWhatsAppUrl } from '../data/siteConfig'

const FOOTER_ROUTES = [
  { label: 'Atlas', to: '/atlas' },
  { label: 'Journeys', to: '/journeys' },
  { label: '100+ FAQs', to: '/faq' },
  { label: 'Chronicles', to: '/chronicles' },
  { label: 'Quest Hub', to: '/quest' },
  { label: 'B2B Partner Desk', to: '/b2b' },
  { label: 'Guest Login', to: '/login' },
] as const

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-parchment text-forest">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-hairline pb-10 md:grid-cols-12">
          {/* Brand Logo & Registered Office */}
          <div className="space-y-3 md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 text-forest hover:opacity-85">
              <img
                src={BRAND.assets.logoTransparent}
                alt="Pahadnama Journeys official emblem"
                loading="lazy"
                className="h-11 w-auto object-contain"
              />
              <span className="font-display text-2xl font-normal text-forest">{BRAND.name}</span>
            </Link>
            <p className="text-sm font-semibold text-forest">{BRAND.tagline}</p>
            <p className="max-w-sm text-sm leading-relaxed text-forest-secondary">
              {BRAND.address}
            </p>
          </div>

          {/* Equal-Value Company Desk Numbers */}
          <div className="space-y-1 text-sm md:col-span-4">
            <p className="pb-1 font-semibold text-forest">Company Mountain Desks</p>
            <p className="flex flex-wrap items-center gap-x-1.5">
              <span className="text-forest-secondary">{BRAND.siliguriDeskLabel}:</span>
              <a
                href={buildWhatsAppUrl('Hello Pahadnama Siliguri & Darjeeling desk, I would like to enquire about a journey.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-forest underline decoration-brass underline-offset-4 hover:text-forest-secondary"
              >
                {BRAND.primaryPhoneDisplay}
              </a>
            </p>
            <p className="flex flex-wrap items-center gap-x-1.5">
              <span className="text-forest-secondary">{BRAND.sikkimDeskLabel}:</span>
              <a
                href={BRAND.secondaryPhoneTel}
                className="inline-flex min-h-11 items-center font-semibold text-forest underline decoration-brass underline-offset-4 hover:text-forest-secondary"
              >
                {BRAND.secondaryPhoneDisplay}
              </a>
            </p>
            <p className="flex flex-wrap items-center gap-x-1.5">
              <span className="text-forest-secondary">Email:</span>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex min-h-11 items-center font-medium text-forest hover:underline"
              >
                {BRAND.email}
              </a>
            </p>
          </div>

          {/* Routes */}
          <nav aria-label="Footer navigation" className="space-y-2 text-sm md:col-span-3">
            <p className="font-semibold text-forest">Explore</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5">
              {FOOTER_ROUTES.map((route) => (
                <li key={route.to}>
                  <Link
                    to={route.to}
                    className="inline-flex min-h-11 items-center text-forest-secondary transition-colors duration-150 hover:text-forest"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-forest-secondary sm:flex-row sm:items-center sm:justify-between">
          <p className="font-medium text-forest">{BRAND.copyright}</p>
          <p className="font-mono-tag text-[11px] text-forest-secondary">
            Pahadnama v4.0 · Northeast Ground OS
          </p>
        </div>
      </div>
    </footer>
  )
}
