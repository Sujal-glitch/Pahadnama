import type { GatewayId } from '../data/builderRoutes'
import { ArrivalBookPreview } from './ArrivalBookPreview'

interface ArrivalBookSectionProps {
  surname: string
  onSurnameChange: (next: string) => void
  gatewayId: GatewayId
  onGatewayChange: (next: GatewayId) => void
}

export function ArrivalBookSection({
  surname,
  onSurnameChange,
  gatewayId,
  onGatewayChange,
}: ArrivalBookSectionProps) {
  const cleanSurname = surname.trim().replace(/[^a-zA-Z\s'-]/g, '') || 'Sharma'

  return (
    <section
      id="arrival-book"
      aria-labelledby="arrival-book-heading"
      className="border-t border-hairline bg-parchment py-20 text-forest md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono-tag text-xs text-brass-deep">
            COMING SOON · GUEST COMMUNITY &amp; KEEPSAKE E-BOOK
          </span>
          <h2
            id="arrival-book-heading"
            className="font-display mt-1.5 text-[clamp(2.1rem,4.5vw,3.6rem)] leading-[1.03] font-normal tracking-[-0.02em] text-forest"
          >
            Make Travel Your Family Name: The {cleanSurname} Pahadnama
          </h2>
        </div>

        <ArrivalBookPreview
          surname={surname}
          onSurnameChange={onSurnameChange}
          gatewayId={gatewayId}
          onGatewayChange={onGatewayChange}
        />
      </div>
    </section>
  )
}
