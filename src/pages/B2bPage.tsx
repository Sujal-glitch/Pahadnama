import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { SealZeroMiddleman } from '../assets/pahadnama-brand'
import { B2bBriefConfigurator } from '../components/B2bBriefConfigurator'
import { PageShell } from '../components/PageShell'
import {
  PARTNER_CORRIDORS,
  STAY_TIER_OPTIONS,
  type PartnerCorridorId,
  type PartnerStayId,
} from '../data/b2bConfig'
import { CAB_CLASSES, type CabClassId } from '../data/builderRoutes'
import { buildWhatsAppUrl } from '../data/siteConfig'

export function B2bPage() {
  const navigate = useNavigate()
  const [corridorId, setCorridorId] = useState<PartnerCorridorId>('darjeeling-sikkim')
  const [cabId, setCabId] = useState<CabClassId>('big-cab')
  const [stayId, setStayId] = useState<PartnerStayId>('standard')
  const [rooms, setRooms] = useState(2)
  const [agencyName, setAgencyName] = useState('')
  const [city, setCity] = useState('')
  const [phone, setPhone] = useState('')
  const [portalCode, setPortalCode] = useState('')

  const corridor = PARTNER_CORRIDORS.find((c) => c.id === corridorId) ?? PARTNER_CORRIDORS[0]
  const stayOpt = STAY_TIER_OPTIONS.find((s) => s.id === stayId) ?? STAY_TIER_OPTIONS[1]
  const cabMeta = CAB_CLASSES.find((c) => c.id === cabId) ?? CAB_CLASSES[1]

  const handleOnboarding = (event: FormEvent) => {
    event.preventDefault()
    if (!agencyName.trim() || !phone.trim()) {
      toast.error('Please enter your agency name and WhatsApp contact.')
      return
    }
    toast.success('Partner onboarding request captured — complete dispatch via WhatsApp below.')
  }

  const handlePortalAccess = (event: FormEvent) => {
    event.preventDefault()
    // shortcut: client-side demo access code gate; replace with server-backed agency auth when live backend connects
    const clean = portalCode.trim().toUpperCase()
    if (clean === 'PN-B2B-2026' || clean === 'PARTNER') {
      window.sessionStorage.setItem('pahadnama_b2b_auth', '1')
      void navigate('/b2b/portal')
      return
    }
    toast.error('Partner code not recognized. Apply below to receive issued partner credentials.')
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* White-Label Non-Poaching Pledge Banner */}
        <div className="rounded-[12px] border border-brass bg-forest p-6 text-parchment sm:p-9">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="font-mono-tag text-xs text-[#E2B459]">
                CONFIDENTIAL TRADE DESK · ALL NORTHEAST &amp; BHUTAN
              </span>
              <h1 className="font-display mt-2 text-4xl leading-tight font-normal text-parchment sm:text-5xl">
                100% White-Label Ground Ops. Confidential Contracted Fleet.
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-parchment/90 sm:text-base">
                Backed by our owned local cabs in Sikkim &amp; Darjeeling and direct Northeast ground teams, every trip runs strictly under your agency name—zero Pahadnama branding on vehicles, zero client poaching, and confidential volume-unlocked contracted rates.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3 border-t border-brass/40 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <SealZeroMiddleman size={58} className="text-[#E2B459]" />
              <div className="text-xs">
                <p className="font-semibold text-parchment">Owned WB + SK Fleet</p>
                <p className="text-parchment/80">6-Corridor NE Ground Desk</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <B2bBriefConfigurator
              corridorId={corridorId}
              cabId={cabId}
              stayId={stayId}
              rooms={rooms}
              onCorridorChange={setCorridorId}
              onCabChange={setCabId}
              onStayChange={setStayId}
              onRoomsChange={setRooms}
            />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <form
              onSubmit={handlePortalAccess}
              className="rounded-[8px] border border-brass bg-parchment-deep/50 p-5"
            >
              <span className="font-mono-tag text-xs text-brass-deep">APPROVED PARTNERS ONLY</span>
              <h2 className="font-display mt-1 text-2xl text-forest">Partner Desk Portal</h2>
              <p className="mt-1 text-xs text-forest-secondary">
                Sign in with your issued agency code to access live quote tools, active bookings, permit status, and contracted fleet allocations.
              </p>
              <div className="mt-3 flex gap-2">
                <label htmlFor="b2b-portal-code" className="sr-only">
                  Partner Access Code
                </label>
                <input
                  id="b2b-portal-code"
                  type="password"
                  value={portalCode}
                  onChange={(e) => setPortalCode(e.target.value)}
                  placeholder="Enter issued partner code"
                  className="min-h-11 flex-1 rounded-[8px] border border-hairline bg-parchment px-3 py-2 font-mono-tag text-base text-forest focus:border-brass focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-11 cursor-pointer rounded-full bg-forest px-5 py-2 text-xs font-semibold text-parchment"
                >
                  Unlock →
                </button>
              </div>
            </form>

            <form
              onSubmit={handleOnboarding}
              className="space-y-3 rounded-[8px] border border-hairline bg-parchment p-5"
            >
              <span className="font-mono-tag text-xs text-brass-deep">NEW AGENCY APPLICATION</span>
              <h2 className="font-display text-2xl text-forest">Request Trial B2B Access</h2>
              <p className="text-xs text-forest-secondary">
                Share your agency details to onboard into our CRM and receive your confidential net quote for this brief.
              </p>
              <div>
                <label htmlFor="b2b-agency-name" className="block text-xs font-semibold text-forest">
                  Agency / Tour Operator Name
                </label>
                <input
                  id="b2b-agency-name"
                  type="text"
                  value={agencyName}
                  onChange={(e) => setAgencyName(e.target.value)}
                  placeholder="e.g. Horizon Holidays Pvt Ltd"
                  className="mt-1 min-h-11 w-full rounded-[8px] border border-hairline bg-parchment px-3 py-2 text-base text-forest focus:border-brass focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="b2b-agency-city" className="block text-xs font-semibold text-forest">
                  City
                </label>
                <input
                  id="b2b-agency-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Kolkata, Delhi, Mumbai, Pune"
                  className="mt-1 min-h-11 w-full rounded-[8px] border border-hairline bg-parchment px-3 py-2 text-base text-forest focus:border-brass focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="b2b-agency-phone" className="block text-xs font-semibold text-forest">
                  Partner WhatsApp Number
                </label>
                <input
                  id="b2b-agency-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 ..."
                  className="mt-1 min-h-11 w-full rounded-[8px] border border-hairline bg-parchment px-3 py-2 text-base text-forest focus:border-brass focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="submit"
                  className="min-h-11 flex-1 cursor-pointer rounded-full border border-hairline bg-parchment-deep px-4 py-2 text-xs font-semibold text-forest hover:border-brass"
                >
                  Save to Desk
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `B2B Partner Application: ${agencyName || 'Agency'} (${city || 'India'}) · Phone: ${phone || 'Pending'} · Brief: ${corridor.label} | ${cabMeta.title} | ${stayOpt.label} | ${rooms} Rooms`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-forest px-4 py-2 text-xs font-semibold text-parchment"
                >
                  Request Confidential Quote →
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
