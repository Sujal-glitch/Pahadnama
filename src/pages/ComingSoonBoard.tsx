import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { PageShell } from '../components/PageShell'
import { PahadnamaSeal } from '../components/PahadnamaSeal'
import { BRAND, buildWhatsAppUrl } from '../data/siteConfig'

export type LockedModuleId = 'atlas' | 'journeys' | 'b2b'

const MODULE_COPY: Record<
  LockedModuleId,
  {
    badge: string
    title: string
    subtitle: string
    highlights: readonly string[]
    waitlistPrompt: string
    whatsappCtaLabel: string
    whatsappNote: string
  }
> = {
  atlas: {
    badge: 'INTERACTIVE ATLAS · VIP PRE-ACCESS',
    title: 'Craft Any Northeast & Bhutan Route Live — Launching Next',
    subtitle:
      'Our 6-corridor route architect connects Sikkim, Darjeeling, Meghalaya, Bhutan, Arunachal, and Assam with instant permit & terrain checks.',
    highlights: [
      'Tap-to-build routes across Sikkim, Darjeeling, Meghalaya, Bhutan, Arunachal & Kaziranga',
      'Smart cab-class matching (Dzire/WagonR, Innova Crysta, Sumo/Bolero & Urbania)',
      'Automatic Sikkim PAP, Chungthang Y-Fork, Bhutan SDF & Arunachal ILP alerts',
    ],
    waitlistPrompt: 'Drop your WhatsApp or email to unlock early access + custom route quote:',
    whatsappCtaLabel: 'Plan My Route with Pahadi Host →',
    whatsappNote: 'Hello Pahadi Host, I want to craft a custom Northeast or Bhutan route now.',
  },
  journeys: {
    badge: 'ALL-NORTHEAST CATALOG · VIP PRE-ACCESS',
    title: 'Explore Every Curated Northeast Circuit — Opening Soon',
    subtitle:
      'Our full circuit vault combines CP/MAP stay plans, terrain-matched cabs, and honest mountain readiness guidance across all 6 corridors.',
    highlights: [
      'Curated circuits spanning North Sikkim, Meghalaya, Kaziranga, Bhutan, Tawang & Darjeeling',
      '5-photo corridor previews, meal-plan options (CP/MAP), and crossed-out hidden fees',
      'Dynamic seasonal pricing tailored live by your Pahadi Host with ₹0 due today',
    ],
    waitlistPrompt: 'Get notified at launch or request tailored options for your dates today:',
    whatsappCtaLabel: 'Get Custom Options on WhatsApp →',
    whatsappNote: 'Hello Pahadi Host, please share dynamic route options for my upcoming trip.',
  },
  b2b: {
    badge: 'CONFIDENTIAL B2B INNER CIRCLE · APPLICATION ONLY',
    title: 'Volume-Unlocked Contracted Fleet Across the Entire Northeast',
    subtitle:
      'Backed by our owned cabs in Sikkim & Darjeeling plus direct ground teams across Meghalaya, Bhutan & Arunachal—strictly white-label with zero public rate leaks.',
    highlights: [
      'Tier 1 Verified Trial Desk: 100% White-Label Non-Poaching Pledge across all 6 corridors',
      'Tier 2 Contracted Inner Circle: unlock private contracted fleet & stay slabs after initial business',
      'Confidential net quotes shared strictly with approved travel-agency partners',
    ],
    waitlistPrompt: 'Enter agency WhatsApp or work email to apply for Trial B2B Onboarding:',
    whatsappCtaLabel: 'Apply via Partner WhatsApp Desk →',
    whatsappNote: 'Hello Pahadnama B2B Desk, we are a travel agency applying for Confidential Trial B2B access.',
  },
}

export function ComingSoonBoard({ module }: { module: LockedModuleId }) {
  const info = MODULE_COPY[module]
  const [contact, setContact] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleWaitlistSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (contact.trim().length < 5) {
      toast.error('Please enter a valid WhatsApp number or email.')
      return
    }
    setSubmitted(true)
    toast.success(
      module === 'b2b'
        ? 'Partner application noted — continue on WhatsApp for confidential verification.'
        : 'VIP early access saved — our Pahadi Host desk will ping you first.'
    )
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-4xl px-3.5 py-12 sm:px-6 sm:py-20">
        <div className="apple-glass-light relative overflow-hidden rounded-[24px] p-6 text-center sm:p-12">
          <div className="mx-auto flex flex-col items-center">
            <PahadnamaSeal size={96} />
            <span className="font-mono-tag mt-5 inline-block rounded-full border border-brass/75 bg-forest px-4 py-1 text-[11px] font-semibold tracking-wider text-[#E2B459]">
              {info.badge}
            </span>
            <h1 className="font-display mt-4 max-w-2xl text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] font-normal text-forest">
              {info.title}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-forest-secondary sm:text-base">
              {info.subtitle}
            </p>
          </div>

          <ul className="mx-auto mt-7 max-w-xl space-y-2.5 rounded-[16px] border border-hairline bg-parchment p-5 text-left text-xs text-forest sm:text-sm">
            {info.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-forest text-[10px] text-parchment">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* VIP Waitlist / Partner Application Hook */}
          <div className="mx-auto mt-6 max-w-xl rounded-[16px] border border-brass/55 bg-parchment-deep/75 p-4 text-left sm:p-5">
            <p className="text-xs font-semibold text-forest">{info.waitlistPrompt}</p>
            {submitted ? (
              <p className="mt-2.5 text-xs leading-relaxed text-forest-secondary">
                <strong className="text-forest">Request recorded ({contact}).</strong> Use the direct button below if you need immediate assistance for upcoming travel dates.
              </p>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                <label htmlFor={`vip-waitlist-${module}`} className="sr-only">
                  WhatsApp or email
                </label>
                <input
                  id={`vip-waitlist-${module}`}
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="WhatsApp number or email..."
                  className="min-h-11 flex-1 rounded-full border border-hairline bg-parchment px-4 text-sm text-forest placeholder:text-forest-secondary/65 focus:border-brass focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-11 shrink-0 cursor-pointer rounded-full bg-forest px-5 text-xs font-semibold text-parchment hover:opacity-90"
                >
                  {module === 'b2b' ? 'Request Partner Access' : 'Join VIP Access'}
                </button>
              </form>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildWhatsAppUrl(
                contact.trim() ? `${info.whatsappNote} (Contact: ${contact.trim()})` : info.whatsappNote
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 py-3 text-xs font-semibold text-parchment transition-opacity hover:opacity-90 sm:text-sm"
            >
              {info.whatsappCtaLabel}
            </a>
            <Link
              to="/faq"
              className="inline-flex min-h-12 items-center rounded-full border border-brass bg-parchment px-5 py-3 text-xs font-semibold text-forest hover:bg-parchment-deep sm:text-sm"
            >
              Explore 104 Mountain FAQs
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-12 items-center rounded-full border border-hairline px-5 py-3 text-xs font-semibold text-forest-secondary hover:border-brass hover:text-forest sm:text-sm"
            >
              ← Back to Homepage
            </Link>
          </div>

          <p className="font-mono-tag mt-6 text-[11px] text-forest-secondary">
            {BRAND.siliguriDeskLabel}: {BRAND.primaryPhoneDisplay} · {BRAND.sikkimDeskLabel}:{' '}
            {BRAND.secondaryPhoneDisplay}
          </p>
        </div>
      </section>
    </PageShell>
  )
}
