import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { PageShell } from '../components/PageShell'

type PortalTab = 'quotes' | 'pipeline' | 'permits' | 'invoices'

const SAMPLE_PIPELINE = [
  { id: 'PN-B2B-408', guest: 'Bose Family (4 Pax)', route: 'Darjeeling + Gangtok 6D', status: 'WB–SK Swap Assigned' },
  { id: 'PN-B2B-412', guest: 'Deshmukh Group (6 Pax)', route: 'North Sikkim Snow Passes 6D', status: 'PAP Docs Verified' },
  { id: 'PN-B2B-419', guest: 'Nair Couple (2 Pax)', route: 'Takdah & Kalimpong 4D', status: 'Confirmed On Desk' },
] as const

export function B2bPortalPage() {
  const [activeTab, setActiveTab] = useState<PortalTab>('quotes')
  const [agencyBrand, setAgencyBrand] = useState('Partner Travels Pvt Ltd')
  const [guestLabel, setGuestLabel] = useState('Patel Family · 4 Adults')
  const [circuitName, setCircuitName] = useState('North Sikkim & Gangtok 6D')
  const [markupRupees, setMarkupRupees] = useState('6500')

  const handleCopyWhiteLabelQuote = async () => {
    const text = `${agencyBrand.toUpperCase()} — MOUNTAIN ITINERARY QUOTE\nGuest: ${guestLabel}\nCircuit: ${circuitName}\nGround Ops: White-Label Verified (Zero Third-Party Branding)\nAgency Margin Included: ₹${markupRupees}`
    try {
      await navigator.clipboard.writeText(text)
      toast.success('White-label quote copied to clipboard!')
    } catch {
      toast.success('White-label quote ready!')
    }
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
          <div>
            <span className="font-mono-tag text-xs text-brass-deep">
              AUTHENTICATED B2B WORKSPACE · WHITE-LABEL MODE
            </span>
            <h1 className="font-display mt-1 text-4xl text-forest">B2B Partner Portal</h1>
          </div>
          <Link
            to="/b2b"
            className="inline-flex min-h-11 items-center rounded-full border border-hairline px-4 py-2 text-xs font-semibold text-forest hover:border-brass"
          >
            ← Back to Partner Desk
          </Link>
        </div>

        <div role="tablist" aria-label="B2B Portal modules" className="mt-6 flex flex-wrap gap-2">
          {(
            [
              { id: 'quotes', label: 'Quote Builder' },
              { id: 'pipeline', label: 'Booking Pipeline' },
              { id: 'permits', label: 'Digital Permit Vault' },
              { id: 'invoices', label: 'GST Invoices' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-11 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold ${
                activeTab === tab.id
                  ? 'border-forest bg-forest text-parchment'
                  : 'border-hairline bg-parchment text-forest-secondary hover:border-brass'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-[8px] border border-hairline bg-parchment p-5 sm:p-7">
          {activeTab === 'quotes' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="space-y-3">
                <h2 className="font-display text-2xl text-forest">White-Label Quote Builder</h2>
                <div>
                  <label htmlFor="portal-agency-brand" className="block text-xs font-semibold text-forest">
                    Your Agency Brand Name
                  </label>
                  <input
                    id="portal-agency-brand"
                    type="text"
                    value={agencyBrand}
                    onChange={(e) => setAgencyBrand(e.target.value)}
                    placeholder="Your Agency Brand Name"
                    className="mt-1 min-h-11 w-full rounded-[8px] border border-hairline px-3 py-2 text-base"
                  />
                </div>
                <div>
                  <label htmlFor="portal-guest-label" className="block text-xs font-semibold text-forest">
                    Guest Name &amp; Pax
                  </label>
                  <input
                    id="portal-guest-label"
                    type="text"
                    value={guestLabel}
                    onChange={(e) => setGuestLabel(e.target.value)}
                    placeholder="Guest Name & Pax"
                    className="mt-1 min-h-11 w-full rounded-[8px] border border-hairline px-3 py-2 text-base"
                  />
                </div>
                <div>
                  <label htmlFor="portal-circuit" className="block text-xs font-semibold text-forest">
                    Circuit Name
                  </label>
                  <input
                    id="portal-circuit"
                    type="text"
                    value={circuitName}
                    onChange={(e) => setCircuitName(e.target.value)}
                    placeholder="Circuit Name"
                    className="mt-1 min-h-11 w-full rounded-[8px] border border-hairline px-3 py-2 text-base"
                  />
                </div>
                <div>
                  <label htmlFor="portal-markup" className="block text-xs font-semibold text-forest">
                    Your Agency Markup (₹)
                  </label>
                  <input
                    id="portal-markup"
                    type="text"
                    value={markupRupees}
                    onChange={(e) => setMarkupRupees(e.target.value)}
                    placeholder="Your Agency Markup (₹)"
                    className="mt-1 min-h-11 w-full rounded-[8px] border border-hairline px-3 py-2 text-base"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-hairline pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                <div>
                  <span className="font-mono-tag text-xs text-brass-deep">LIVE WHITE-LABEL PREVIEW</span>
                  <h3 className="font-display mt-1 text-2xl text-forest">{agencyBrand}</h3>
                  <p className="mt-2 text-sm text-forest">
                    <strong>Client:</strong> {guestLabel}
                  </p>
                  <p className="text-sm text-forest">
                    <strong>Itinerary:</strong> {circuitName}
                  </p>
                  <p className="mt-2 text-xs text-forest-secondary">
                    Prepared exclusively under {agencyBrand} branding · Non-Poaching Pledge Active.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyWhiteLabelQuote}
                  className="mt-5 min-h-11 cursor-pointer rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-parchment"
                >
                  Copy White-Label Quote
                </button>
              </div>
            </div>
          )}

          {activeTab === 'pipeline' && (
            <div className="space-y-3">
              <h2 className="font-display text-2xl text-forest">Active Partner Bookings</h2>
              <div className="divide-y divide-hairline">
                {SAMPLE_PIPELINE.map((item) => (
                  <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                    <div>
                      <span className="font-mono-tag text-xs text-brass-deep">{item.id}</span>
                      <p className="font-semibold text-forest">{item.guest}</p>
                      <p className="text-xs text-forest-secondary">{item.route}</p>
                    </div>
                    <span className="font-mono-tag rounded-full border border-forest/30 bg-parchment-deep px-3 py-1 text-xs font-semibold text-forest">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'permits' && (
            <div className="space-y-3 text-sm">
              <h2 className="font-display text-2xl text-forest">Digital Permit Vault Checklist</h2>
              <ul className="divide-y divide-hairline text-xs text-forest-secondary">
                <li className="py-3">
                  <strong className="text-forest">Sikkim PAP/RAP:</strong> Original Voter ID / Passport / DL + 2 passport photos (Aadhaar never accepted).
                </li>
                <li className="py-3">
                  <strong className="text-forest">Bhutan Entry:</strong> Original Passport (6m+ valid) or Voter ID · Indian SDF ₹1,200/night (ages 6–12 ₹600).
                </li>
                <li className="py-3">
                  <strong className="text-forest">Arunachal ILP:</strong> Pre-cleared online ILP prior to Bhalukpong gate.
                </li>
              </ul>
            </div>
          )}

          {activeTab === 'invoices' && (
            <div className="space-y-3 text-sm">
              <h2 className="font-display text-2xl text-forest">Partner GST &amp; Settlement Desk</h2>
              <p className="text-xs text-forest-secondary">
                Itemized B2B tax invoices and Rangpo fleet dispatch vouchers are issued directly from our Kadamtala, Darjeeling office desk.
              </p>
              <button
                type="button"
                onClick={() => toast.success('Sample GST invoice statement queued for download.')}
                className="min-h-11 cursor-pointer rounded-full bg-forest px-5 py-2 text-xs font-semibold text-parchment"
              >
                Download Sample B2B Statement
              </button>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  )
}
