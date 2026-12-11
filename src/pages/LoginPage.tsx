import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { FrameBrassCorners } from '../assets/pahadnama-brand'
import { PageShell } from '../components/PageShell'
import { BRAND, buildWhatsAppUrl } from '../data/siteConfig'

export function LoginPage() {
  const [searchParams] = useSearchParams()
  const [guestId, setGuestId] = useState(() => searchParams.get('id') ?? '')
  const [passcode, setPasscode] = useState('')
  const [waitlistContact, setWaitlistContact] = useState('')
  const [waitlistSaved, setWaitlistSaved] = useState(false)

  const handlePortalSubmit = (event: FormEvent) => {
    event.preventDefault()
    toast.info('Create Your Own Pahadnama E-Book is launching soon—join the early-access waitlist below!')
  }

  const handleWaitlist = (event: FormEvent) => {
    event.preventDefault()
    if (!waitlistContact.trim()) return
    setWaitlistSaved(true)
    toast.success('You are on the Pahadnama E-Book early-access list!')
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-4xl px-3 py-10 sm:px-6 sm:py-16">
        <FrameBrassCorners className="rounded-[12px] border border-brass/75 bg-parchment p-6 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <img
              src={BRAND.assets.crestForestTransparent}
              alt="Pahadnama crest"
              width={96}
              height={50}
              className="h-12 w-auto object-contain"
            />
            <span className="font-mono-tag mt-4 rounded-full border border-brass bg-parchment-deep px-3.5 py-1 text-xs font-semibold text-brass-deep">
              GUEST PORTAL · LAUNCHING SOON
            </span>
            <h1 className="font-display mt-3 text-4xl font-normal text-forest sm:text-5xl">
              Create Your Own Pahadnama E-Book 📖
            </h1>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-forest-secondary">
              Every confirmed guest will soon sign in here to customize their personal mountain chronicle—complete with day plans, Rangpo swap contacts, photos, and story chapters.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Guest Login Preview Form */}
            <form
              onSubmit={handlePortalSubmit}
              className="space-y-3 rounded-[8px] border border-hairline bg-parchment-deep/45 p-5"
            >
              <h2 className="font-display text-2xl text-forest">Guest Login Preview</h2>
              <div>
                <label htmlFor="login-guest-id" className="block text-xs font-semibold text-forest">
                  Booking / Guest ID
                </label>
                <input
                  id="login-guest-id"
                  type="text"
                  value={guestId}
                  onChange={(e) => setGuestId(e.target.value)}
                  placeholder="e.g. PN-SHARMA-2026"
                  className="mt-1 min-h-11 w-full rounded-[8px] border border-hairline bg-parchment px-3 py-2 text-base text-forest focus:border-brass focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="login-passcode" className="block text-xs font-semibold text-forest">
                  Passcode
                </label>
                <input
                  id="login-passcode"
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1 min-h-11 w-full rounded-[8px] border border-hairline bg-parchment px-3 py-2 text-base text-forest focus:border-brass focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="min-h-11 w-full cursor-pointer rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-parchment hover:opacity-90"
              >
                Preview Guest Sign-In
              </button>
            </form>

            {/* Waitlist / Notify Trigger */}
            <div className="flex flex-col justify-between rounded-[8px] border border-brass/70 bg-forest p-5 text-parchment">
              <div>
                <span className="font-mono-tag text-xs text-[#E2B459]">
                  EARLY ACCESS WAITLIST
                </span>
                <h2 className="font-display mt-1 text-2xl text-parchment">
                  Get Notified When E-Book Builder Opens
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-parchment/85">
                  Planning Sikkim, Meghalaya, Bhutan, Arunachal, or Darjeeling? Drop your WhatsApp or email—or read our sample edition inside Chronicles right now.
                </p>
              </div>

              {waitlistSaved ? (
                <p className="mt-4 border-t border-brass/50 pt-3 text-xs text-parchment">
                  <strong>Saved!</strong> We will notify you first as soon as personal Guest E-Book creation opens.
                </p>
              ) : (
                <form onSubmit={handleWaitlist} className="mt-4 space-y-2.5">
                  <label htmlFor="waitlist-contact" className="sr-only">
                    WhatsApp or email for E-Book waitlist
                  </label>
                  <input
                    id="waitlist-contact"
                    type="text"
                    required
                    value={waitlistContact}
                    onChange={(e) => setWaitlistContact(e.target.value)}
                    placeholder="WhatsApp number or email..."
                    className="min-h-11 w-full rounded-[8px] border border-brass/50 bg-forest-secondary px-3 py-2 text-base text-parchment placeholder:text-parchment/60 focus:border-brass focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-11 w-full cursor-pointer rounded-full bg-parchment px-5 py-2.5 text-xs font-semibold text-forest"
                  >
                    Notify Me at Launch
                  </button>
                </form>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-brass/35 pt-3 text-xs">
                <Link to="/chronicles" className="text-[#E2B459] underline">
                  Read Sample E-Book →
                </Link>
                <a
                  href={buildWhatsAppUrl('Hello Pahadnama desk, I checked Guest Login and want early access for my trip E-Book.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-parchment/90 underline"
                >
                  WhatsApp Desk
                </a>
              </div>
            </div>
          </div>
        </FrameBrassCorners>
      </section>
    </PageShell>
  )
}
