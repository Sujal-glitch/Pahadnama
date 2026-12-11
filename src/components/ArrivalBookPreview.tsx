import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { GatewayId } from '../data/builderRoutes'
import { ArrivalBookVisual } from './ArrivalBookVisual'

const SAMPLE_SURNAMES = ['Sharma', 'Chhetri', 'Banerjee', 'Kulkarni'] as const

interface ArrivalBookPreviewProps {
  surname: string
  onSurnameChange: (next: string) => void
  gatewayId?: GatewayId
  onGatewayChange?: (next: GatewayId) => void
}

export function ArrivalBookPreview({ surname, onSurnameChange }: ArrivalBookPreviewProps) {
  const [isPeekOpen, setIsPeekOpen] = useState(false)
  const bookSectionRef = useRef<HTMLDivElement>(null)

  const cleanSurname = surname.trim().replace(/[^a-zA-Z\s'-]/g, '')
  const displaySurname = cleanSurname.length > 0 ? cleanSurname : 'Sharma'
  const folioTitle = `The ${displaySurname} Pahadnama`

  return (
    <div ref={bookSectionRef} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
      <div className="space-y-5 lg:col-span-6">
        <div className="space-y-2.5">
          <h3 className="font-display text-3xl leading-tight font-normal text-forest sm:text-5xl">
            {folioTitle}
          </h3>
          <p className="max-w-[52ch] text-base leading-relaxed text-forest-secondary">
            Every confirmed trip comes with a complimentary digital keepsake book crafted around your family name.
          </p>
          <p className="max-w-[52ch] text-sm leading-relaxed text-forest-secondary">
            Inside, keep your day-by-day drive notes, mountain photos, and trail stories together.
          </p>
        </div>

        <div>
          <label htmlFor="book-surname-input" className="block text-xs font-semibold text-forest">
            Type your family or group surname
          </label>
          <input
            id="book-surname-input"
            type="text"
            maxLength={24}
            value={surname}
            onChange={(e) => onSurnameChange(e.target.value)}
            placeholder="Enter surname (e.g. Sharma)"
            className="mt-1.5 min-h-11 w-full rounded-[8px] border border-hairline bg-parchment px-3.5 py-2 text-base text-forest placeholder:text-forest-secondary/60 focus:border-brass focus:outline-none"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {SAMPLE_SURNAMES.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => onSurnameChange(sample)}
                className={`min-h-11 min-w-11 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  displaySurname.toLowerCase() === sample.toLowerCase()
                    ? 'border-forest bg-forest text-parchment'
                    : 'border-hairline bg-parchment text-forest-secondary hover:border-brass hover:text-forest'
                }`}
              >
                {sample}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-1">
          <Link
            to="/chronicles"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-semibold text-parchment transition-opacity duration-150 hover:opacity-90"
          >
            Preview Sample E-Book →
          </Link>
        </div>
      </div>

      <ArrivalBookVisual
        bookSectionRef={bookSectionRef}
        folioTitle={folioTitle}
        isPeekOpen={isPeekOpen}
        onTogglePeek={() => setIsPeekOpen((prev) => !prev)}
        onOpenPeek={() => setIsPeekOpen(true)}
        onClosePeek={() => setIsPeekOpen(false)}
      />
    </div>
  )
}
