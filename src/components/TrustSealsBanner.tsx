import { PARTNER_TRUST_SEALS } from '../data/trustSeals'
import { CorridorPartnerMarquee } from './CorridorPartnerMarquee'
import { PahadnamaSeal } from './PahadnamaSeal'

export function TrustSealsBanner() {
  return (
    <section
      id="trust-seals"
      aria-labelledby="trust-seals-heading"
      className="border-t border-hairline bg-parchment-deep/55 py-16 text-forest md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
          <div className="flex items-center gap-4">
            <PahadnamaSeal size={80} className="hidden sm:inline-flex" />
            <div>
              <h2
                id="trust-seals-heading"
                className="font-display text-3xl font-normal text-forest sm:text-4xl"
              >
                Verified Ground Credentials &amp; Classic Seals
              </h2>
              <p className="mt-1 text-xs font-medium text-forest-secondary sm:text-sm">
                Authentic local registrations, taxi associations, and Pahadnama Classic certification.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {PARTNER_TRUST_SEALS.map((seal) => (
            <div
              key={seal.id}
              className="flex flex-col items-center justify-between rounded-[14px] border border-hairline bg-parchment p-4 text-center transition-colors duration-150 hover:border-brass/70"
            >
              <div className="flex h-16 w-full items-center justify-center rounded-[10px] border border-hairline/70 bg-white px-3 py-2">
                <img
                  src={seal.image}
                  alt={seal.alt}
                  className="h-10 w-auto max-w-full object-contain md:h-12"
                />
              </div>
              <div className="mt-3">
                <p className="text-xs font-semibold leading-snug text-forest">{seal.title}</p>
                <p className="mt-0.5 text-[11px] text-forest-secondary">{seal.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <CorridorPartnerMarquee />
      </div>
    </section>
  )
}
