import { useState } from 'react'
import { toast } from 'sonner'
import {
  RouteCardArunachalTawang,
  RouteCardBhutanOverland,
  RouteCardDarjeelingTea,
  RouteCardMeghalayaRivers,
  RouteCardNepalEastern,
  RouteCardNorthSikkim,
  SealGroundOpsVerified,
} from '../assets/pahadnama-brand'
import type { GatewayId } from '../data/builderRoutes'
import type { CabCategoryId, StayTierId } from '../data/fleetAndStays'
import {
  buildGroundPrescription,
  getGroundProfile,
  type TravellerPersonaId,
} from '../data/groundIntelligence'
import type { RouteCardId, SignaturePackage } from '../data/packages'
import { buildWhatsAppUrl } from '../data/siteConfig'
import { ModalDialog } from './ModalDialog'
import { PackageGroundDetails } from './PackageGroundDetails'

interface PackageModalProps {
  pkg: SignaturePackage | null
  personaId?: TravellerPersonaId
  stayTier?: StayTierId
  cabId?: CabCategoryId
  onCustomize: (gatewayId: GatewayId, stopIds: readonly string[]) => void
  onScheduleHost?: (note: string) => void
  onClose: () => void
}

function StaticRouteDiagram({ routeCardId }: { routeCardId: RouteCardId }) {
  switch (routeCardId) {
    case 'north-sikkim':
      return <RouteCardNorthSikkim />
    case 'bhutan-overland':
      return <RouteCardBhutanOverland />
    case 'darjeeling-tea':
      return <RouteCardDarjeelingTea />
    case 'meghalaya-rivers':
      return <RouteCardMeghalayaRivers />
    case 'arunachal-tawang':
      return <RouteCardArunachalTawang />
    case 'nepal-eastern':
      return <RouteCardNepalEastern />
  }
}

export function PackageModal({
  pkg,
  personaId = 'family-kids',
  stayTier = 'standard',
  cabId = '6-7-seater',
  onCustomize,
  onScheduleHost,
  onClose,
}: PackageModalProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)

  if (!pkg) {
    return (
      <ModalDialog open={false} onClose={onClose} labelledBy="package-dialog-title">
        {null}
      </ModalDialog>
    )
  }

  const photos = pkg.photoSplit
  const safeIdx = activePhotoIndex < photos.length ? activePhotoIndex : 0
  const featuredPhoto = photos[safeIdx] ?? { src: pkg.image, alt: pkg.imageAlt, label: pkg.region }
  const groundProfile = getGroundProfile(pkg.id)
  const prescription = buildGroundPrescription(personaId, stayTier, cabId, pkg.id)

  const handleCopySummary = async () => {
    const summary = `${pkg.title} (${pkg.durationTag}) — ${pkg.dayByDay
      .map((d) => `${d.day}: ${d.route}`)
      .join(' | ')}`
    try {
      await navigator.clipboard.writeText(summary)
      toast.success('Route summary copied.')
    } catch {
      toast.success('Route summary ready on WhatsApp.')
    }
  }

  return (
    <ModalDialog open onClose={onClose} labelledBy="package-dialog-title">
      <div className="max-h-[85vh] overflow-y-auto overscroll-contain">
        {/* Header + 5-Photo Split Gallery */}
        <div className="relative border-b border-hairline bg-parchment-deep/60 p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono-tag text-xs text-brass-deep">
                {pkg.region} · {pkg.durationTag} · {pkg.elevationTag}
              </span>
              <h3
                id="package-dialog-title"
                className="font-display mt-1 text-3xl leading-tight font-normal text-forest"
              >
                {pkg.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close package details"
              className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-parchment text-forest hover:border-brass"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] border border-hairline bg-parchment sm:col-span-6 sm:aspect-auto sm:h-64">
              <img
                src={featuredPhoto.src}
                alt={featuredPhoto.alt}
                width={800}
                height={500}
                className="h-full w-full object-cover"
              />
              <span className="font-mono-tag absolute bottom-2 left-2 rounded bg-forest/90 px-2.5 py-0.5 text-xs text-parchment">
                {featuredPhoto.label} ({safeIdx + 1}/{photos.length || 1})
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:col-span-6">
              {photos.slice(1, 5).map((photo, idx) => {
                const realIndex = idx + 1
                const selected = realIndex === safeIdx
                return (
                  <button
                    key={`${pkg.id}-${photo.label}`}
                    type="button"
                    aria-label={`View ${photo.label}`}
                    onClick={() => setActivePhotoIndex(realIndex)}
                    className={`relative h-20 cursor-pointer overflow-hidden rounded-[8px] border sm:h-[7.75rem] ${
                      selected ? 'border-brass ring-1 ring-brass' : 'border-hairline opacity-95 hover:opacity-100'
                    }`}
                  >
                    <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
                    <span className="font-mono-tag absolute bottom-1 left-1 rounded bg-forest/80 px-1.5 py-0.5 text-[10px] text-parchment">
                      {photo.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {photos.length > 0 && (
            <div className="mt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setActivePhotoIndex(0)}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
                  safeIdx === 0
                    ? 'border-forest bg-forest text-parchment'
                    : 'border-hairline bg-parchment text-forest-secondary hover:border-brass'
                }`}
              >
                <span>Lead Scene: {photos[0].label}</span>
              </button>
              <span className="font-mono-tag text-xs text-forest-secondary">
                {groundProfile.seasonPulse}
              </span>
            </div>
          )}
        </div>

        <div className="space-y-6 p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
            <div className="flex items-center justify-between gap-4 rounded-[8px] border border-hairline bg-parchment-deep/45 p-4 sm:col-span-7">
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-forest">
                  Pahadnama Ground Ops · Zero Subcontracting
                </p>
                <p className="text-xs leading-relaxed text-forest-secondary">{pkg.hook}</p>
                <p className="font-mono-tag text-[11px] font-semibold text-brass-deep">
                  Your Match: {prescription.summaryLine}
                </p>
                <p className="text-[11px] text-forest-secondary">
                  {prescription.persona.coachHookNote}
                </p>
              </div>
              <SealGroundOpsVerified size={62} className="shrink-0 text-forest" />
            </div>

            <div className="overflow-hidden rounded-[8px] border border-hairline bg-parchment sm:col-span-5">
              <StaticRouteDiagram routeCardId={pkg.routeCardId} />
            </div>
          </div>

          <PackageGroundDetails
            pkg={pkg}
            groundProfile={groundProfile}
            stayTierLabel={prescription.stayTierLabel}
          />

          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-hairline bg-parchment pt-5 pb-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="min-h-11 cursor-pointer rounded-full border border-hairline bg-parchment px-4 py-2 text-xs font-semibold text-forest hover:border-brass"
              >
                Copy Route
              </button>
              <button
                type="button"
                onClick={() => onCustomize(pkg.builderGatewayId, pkg.builderNodeIds)}
                className="min-h-11 cursor-pointer rounded-full border border-brass bg-parchment-deep px-4 py-2 text-xs font-semibold text-forest hover:bg-parchment"
              >
                Customize in Atlas →
              </button>
              {onScheduleHost && (
                <button
                  type="button"
                  onClick={() =>
                    onScheduleHost(
                      `${pkg.title} (${pkg.durationTag}) · ${prescription.coachBrief}`
                    )
                  }
                  className="min-h-11 cursor-pointer rounded-full border border-forest bg-parchment px-4 py-2 text-xs font-semibold text-forest hover:bg-parchment-deep"
                >
                  Schedule Host Call
                </button>
              )}
            </div>

            <a
              href={buildWhatsAppUrl(
                `Hello Pahadi Host! Please share a live date-matched quote for "${pkg.title}" (${pkg.durationTag}) — ${prescription.coachBrief} (${groundProfile.recommendedMealPlan} meal fit).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-parchment hover:opacity-90"
            >
              Get Live Quote on WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </ModalDialog>
  )
}
