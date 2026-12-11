import {
  FleetBigCab,
  FleetHillWorkhorse,
  FleetLuxuryBus,
  FleetSmallCab,
} from '../assets/pahadnama-brand'
import { CAB_CLASSES, type CabClassId } from '../data/builderRoutes'
import { ModalDialog } from './ModalDialog'

interface CabSelectorModalProps {
  open: boolean
  selectedCabId: CabClassId
  totalGuests: number
  onSelectCab: (cabId: CabClassId) => void
  onClose: () => void
}

function CabGlyph({ id }: { id: CabClassId }) {
  switch (id) {
    case 'small-cab':
      return <FleetSmallCab size={30} className="text-forest" />
    case 'big-cab':
      return <FleetBigCab size={30} className="text-forest" />
    case 'non-luxury':
      return <FleetHillWorkhorse size={30} className="text-forest" />
    case 'luxury-bus':
      return <FleetLuxuryBus size={30} className="text-forest" />
  }
}

export function CabSelectorModal({
  open,
  selectedCabId,
  totalGuests,
  onSelectCab,
  onClose,
}: CabSelectorModalProps) {
  return (
    <ModalDialog open={open} onClose={onClose} labelledBy="cab-selector-title">
      <div className="max-h-[85vh] overflow-y-auto overscroll-contain p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <h3 id="cab-selector-title" className="font-display text-3xl leading-tight font-normal text-forest">
              Choose Your Mountain Cab Class
            </h3>
            <p className="mt-1 text-sm text-forest-secondary">
              Select the vehicle comfort suited to your {totalGuests} {totalGuests === 1 ? 'traveller' : 'travellers'} and terrain.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cab selector"
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-parchment text-forest hover:border-brass"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {CAB_CLASSES.map((cab, index) => {
            const isSelected = cab.id === selectedCabId
            const overCapacity = totalGuests > cab.maxSeats

            return (
              <button
                key={cab.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  onSelectCab(cab.id)
                  onClose()
                }}
                className={`flex h-full cursor-pointer flex-col justify-between rounded-[8px] border p-4 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-forest bg-parchment-deep'
                    : 'border-hairline bg-parchment hover:border-brass'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex size-11 items-center justify-center rounded-[8px] border border-hairline bg-parchment">
                      <CabGlyph id={cab.id} />
                    </span>
                    <span className="font-mono-tag rounded border border-brass/70 bg-parchment px-2 py-0.5 text-xs text-forest">
                      {index + 1} · {cab.capacity}
                    </span>
                  </div>

                  <h4 className="font-display mt-3 text-2xl font-normal text-forest">
                    {cab.title}
                  </h4>
                  <p className="mt-0.5 text-xs font-semibold text-brass-deep">
                    {cab.examples}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-forest-secondary">
                    {cab.terrainNote}
                  </p>
                </div>

                <div className="mt-3 space-y-1.5 border-t border-hairline pt-2.5">
                  {cab.bookingNote && (
                    <p className="text-xs font-medium text-error">{cab.bookingNote}</p>
                  )}
                  {overCapacity && (
                    <p className="text-xs font-medium text-brass-deep">
                      Crew of {totalGuests} exceeds 1 vehicle ({cab.capacity}) — desk can pair multiple cabs.
                    </p>
                  )}
                  <span className="inline-block text-xs font-semibold text-forest">
                    {isSelected ? 'Selected for your map' : 'Select this cab'}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        <p className="mt-5 rounded-[8px] border border-hairline bg-parchment-deep/70 p-3 text-xs leading-relaxed text-forest-secondary">
          <strong className="text-forest">WB &amp; SK Fleet Rule:</strong> WB vehicles operate Darjeeling hills and gateway pickups; SK vehicles handle Sikkim sightseeing and permits with seamless Rangpo/Melli handoffs.
        </p>
      </div>
    </ModalDialog>
  )
}
