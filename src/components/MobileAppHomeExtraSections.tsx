import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FAQ_KNOWLEDGE_BASE } from '../data/faqKnowledgeBase'
import { VERIFIED_FAQS } from '../data/faqs'
import { BRAND, buildWhatsAppUrl } from '../data/siteConfig'
import { MobileHostsAndTrust } from './MobileHostsAndTrust'
import { TrioInteractiveStage } from './TrioInteractiveStage'

interface MobileAppHomeExtraSectionsProps {
  surname: string
  onSurnameChange: (next: string) => void
}

const HOST_STORY_CARDS = [
  {
    id: 'rangpo',
    title: 'One Desk Across Every State Border',
    line: 'WB, Sikkim, Bhutan & NE cabs coordinated smoothly by our desk—zero roadside drama.',
    image: '/images/gateway-sikkim.webp',
  },
  {
    id: 'rupee',
    title: 'Every Permit & Extra Declared Upfront',
    line: 'Bhutan SDF, Arunachal ILP, Nathula, and Zero Point extras explained clearly before ₹1.',
    image: '/images/circuits/yumthang-valley.webp',
  },
  {
    id: 'honest',
    title: 'Honest Mountain Realities',
    line: 'When snow closes a pass, our local ops desk alerts you early and pivots smoothly.',
    image: '/images/hero-kanchenjunga.webp',
  },
  {
    id: 'whatsapp',
    title: 'Personal Pahadi Host on WhatsApp',
    line: 'One dedicated Pahadi representative from pickup to drop—zero call-center bots.',
    image: '/images/circuits/himalayan-homestay.webp',
  },
] as const

const SAMPLE_SURNAMES = ['Sharma', 'Chhetri', 'Banerjee', 'Kulkarni'] as const
const TOP_MOBILE_FAQS = VERIFIED_FAQS.slice(0, 4)

export function MobileAppHomeExtraSections({
  surname,
  onSurnameChange,
}: MobileAppHomeExtraSectionsProps) {
  const [hostSlideIdx, setHostSlideIdx] = useState(0)
  const [openFaqId, setOpenFaqId] = useState<string>(TOP_MOBILE_FAQS[0].id)

  const cleanSurname = surname.trim().replace(/[^a-zA-Z\s'-]/g, '') || 'Sharma'

  const handleHowHostScroll = (el: HTMLDivElement) => {
    const cardW = el.firstElementChild?.getBoundingClientRect().width ?? 280
    const nextIdx = Math.min(
      HOST_STORY_CARDS.length - 1,
      Math.max(0, Math.round(el.scrollLeft / (cardW + 12)))
    )
    setHostSlideIdx(nextIdx)
  }

  return (
    <>
      <MobileHostsAndTrust />

      {/* Band 4.5: Compact Typical Portals vs Pahadnama Direct Proof */}
      <section className="cv-auto space-y-2.5 border-t border-hairline pt-6">
        <span className="font-mono-tag text-[10px] font-semibold text-brass-deep">
          BROKER CHAINS VS. OWNED GROUND DESK
        </span>
        <h2 className="font-display text-2xl text-forest">
          Why Direct Beats Travel Portals
        </h2>
        <div className="grid grid-cols-1 gap-2.5">
          <div className="rounded-[14px] border border-hairline bg-parchment-deep/75 p-3.5 text-xs text-forest-secondary">
            <p className="font-mono-tag text-[10px] font-semibold text-forest-secondary">
              TYPICAL PORTALS: YOU → PORTAL → BROKER → RANDOM CAB
            </p>
            <p className="mt-1.5 line-through decoration-error/60">
              Hidden border markups · Rangpo &amp; Jaigaon cab confusion · Zero local rescue
            </p>
          </div>
          <div className="rounded-[14px] border border-brass bg-forest p-4 text-xs text-parchment">
            <p className="font-mono-tag text-[10px] font-semibold text-[#E2B459]">
              PAHADNAMA DIRECT · 6 NORTHEAST CORRIDORS
            </p>
            <p className="mt-1.5 leading-relaxed text-parchment/95">
              ✓ Owned WB &amp; SK fleet + verified NE ground ops · ✓ Seamless border swaps · ✓ Dedicated Pahadi Host Coach
            </p>
          </div>
        </div>
      </section>

      {/* Band 5: How We Host? Peeking Photo Carousel */}
      <section className="cv-auto space-y-3 border-t border-hairline pt-6">
        <h2 className="font-display text-2xl text-forest">How We Host Every Mile</h2>
        <div
          onScroll={(e) => handleHowHostScroll(e.currentTarget)}
          className="no-scrollbar -mx-3.5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3.5 pb-1"
        >
          {HOST_STORY_CARDS.map((card) => (
            <article
              key={card.id}
              className="relative h-64 w-[82vw] max-w-[310px] shrink-0 snap-start overflow-hidden rounded-[16px] border border-hairline bg-forest"
            >
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(17, 50, 27, 0.96) 14%, rgba(17, 50, 27, 0.45) 60%, transparent 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-display text-xl leading-snug text-parchment">{card.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-parchment/90">{card.line}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="flex justify-center gap-1.5" aria-hidden="true">
          {HOST_STORY_CARDS.map((card, idx) => (
            <span
              key={`hdot-${card.id}`}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                idx === hostSlideIdx ? 'w-5 bg-forest' : 'w-1.5 bg-hairline'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Band 6: Family Name Community Tease & Chronicles Trio */}
      <section className="cv-auto space-y-3 border-t border-hairline pt-6">
        <span className="font-mono-tag text-[10px] text-brass-deep">
          COMING SOON · TRAVEL FAMILY COMMUNITY
        </span>
        <h2 className="font-display text-2xl text-forest">
          Make Travel Your Family Name: The {cleanSurname} Pahadnama
        </h2>

        <input
          type="text"
          aria-label="Type your family or group surname"
          value={surname}
          maxLength={24}
          onChange={(e) => onSurnameChange(e.target.value)}
          placeholder="Type surname (e.g. Sharma)"
          className="min-h-11 w-full rounded-[10px] border border-hairline bg-parchment px-3.5 py-2 text-sm text-forest focus:border-brass focus:outline-none"
        />

        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_SURNAMES.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => onSurnameChange(sample)}
              className={`min-h-9 rounded-full border px-3 text-xs font-medium ${
                cleanSurname.toLowerCase() === sample.toLowerCase()
                  ? 'border-forest bg-forest text-parchment'
                  : 'border-hairline bg-parchment text-forest-secondary'
              }`}
            >
              {sample}
            </button>
          ))}
        </div>

        <div className="mx-auto max-w-[260px] rounded-r-[12px] rounded-l-sm border border-brass/75 bg-forest p-4 text-center text-parchment shadow-lg">
          <div className="rounded-sm border border-brass/65 px-3 py-6">
            <img
              src={BRAND.assets.crestLightTransparent}
              alt="Pahadnama crest"
              loading="lazy"
              className="mx-auto h-10 w-auto object-contain"
            />
            <p className="font-display mt-4 text-2xl text-[#E2B459]">
              The {cleanSurname} Pahadnama
            </p>
            <p className="mt-4 border-t border-brass/40 pt-3 text-[11px] text-parchment/90">
              Hosted by Locals · Crafted for the Mountains
            </p>
          </div>
        </div>

        <Link
          to="/chronicles"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-forest px-4 text-xs font-semibold text-parchment"
        >
          Preview Chronicles &amp; Sample E-Book →
        </Link>
      </section>

      {/* Chronicles Trio Mascot Teaser */}
      <section className="cv-auto -mx-3.5 bg-forest px-4 py-7 text-center text-parchment">
        <img
          src={BRAND.assets.crestLightTransparent}
          alt="Pahadnama crest"
          loading="lazy"
          className="mx-auto h-9 w-auto object-contain"
        />
        <h2 className="font-display mt-3 text-2xl text-parchment">
          Pahadnama: Chronicles of the Mountain
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-parchment/85">
          Meet Tara, Chacha, and our Pahadi Host—and unlock <code>QUEST-...</code> trip credits.
        </p>

        <div className="mt-4">
          <TrioInteractiveStage compact />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            to="/chronicles"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-parchment px-3 text-xs font-semibold text-forest"
          >
            Meet the Trio →
          </Link>
          <Link
            to="/quest"
            className="apple-glass-dark inline-flex min-h-11 items-center justify-center rounded-full px-3 text-xs font-semibold text-parchment"
          >
            Quest Hub
          </Link>
        </div>
      </section>

      {/* Band 7: Top 4 Quick FAQs + 104 FAQ Hub CTA */}
      <section className="cv-auto space-y-3 pt-2">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl text-forest">Quick Mountain Answers</h2>
          <Link to="/faq" className="text-xs font-semibold text-brass-deep underline">
            All {FAQ_KNOWLEDGE_BASE.length} FAQs →
          </Link>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {TOP_MOBILE_FAQS.map((faq) => {
            const isOpen = faq.id === openFaqId
            return (
              <div key={faq.id} className="py-1.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId((prev) => (prev === faq.id ? '' : faq.id))}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 py-2 text-left text-xs font-semibold text-forest"
                >
                  <span>{faq.question}</span>
                  <span className="font-mono-tag text-brass-deep">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <p className="pb-2.5 text-xs leading-relaxed text-forest-secondary">{faq.answer}</p>
                )}
              </div>
            )
          })}
        </div>

        <Link
          to="/faq"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-forest px-4 text-xs font-semibold text-parchment"
        >
          Search All {FAQ_KNOWLEDGE_BASE.length} Mountain FAQs →
        </Link>
      </section>

      {/* Mobile Corporate Footer */}
      <footer className="space-y-3 border-t border-hairline pt-5 pb-4 text-center text-xs text-forest-secondary">
        <img
          src={BRAND.assets.logoTransparent}
          alt="Pahadnama Journeys logo"
          loading="lazy"
          className="mx-auto h-10 w-auto object-contain"
        />
        <div className="space-y-1 text-forest">
          <p>
            {BRAND.siliguriDeskLabel}:{' '}
            <a
              href={buildWhatsAppUrl('Hello Pahadnama Siliguri & Darjeeling desk.')}
              className="font-semibold underline decoration-brass"
            >
              {BRAND.primaryPhoneDisplay}
            </a>
          </p>
          <p>
            {BRAND.sikkimDeskLabel}:{' '}
            <a
              href={BRAND.secondaryPhoneTel}
              className="font-semibold underline decoration-brass"
            >
              {BRAND.secondaryPhoneDisplay}
            </a>
          </p>
          <p>
            <a href={`mailto:${BRAND.email}`} className="font-medium underline">
              {BRAND.email}
            </a>
          </p>
        </div>
        <p className="font-medium text-forest">{BRAND.copyright}</p>
        <p className="font-mono-tag text-[10px] text-forest-secondary">
          Pahadnama v4.0 · Northeast Ground OS
        </p>
      </footer>
    </>
  )
}
