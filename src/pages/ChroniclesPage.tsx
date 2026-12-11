import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FrameBrassCorners } from '../assets/pahadnama-brand'
import { TrioChachaSvg, TrioPahadiHostSvg, TrioTaraSvg } from '../assets/trio'
import { PageShell } from '../components/PageShell'
import { TrioInteractiveStage } from '../components/TrioInteractiveStage'
import { TRAIL_GUIDES } from '../data/stories'

const EBOOK_PAGES = [
  {
    id: 'plan',
    tab: 'Page 1 · Plan',
    title: 'Day-by-Day Drive & Border Swap Plan',
    lines: [
      '07:30 AM · Owned gateway cab picks up at IXB / NJP / GAU — driver plate shared 24h earlier.',
      '10:30 AM · Scenic tea or waterfall halt before state checkposts (Rangpo, Bhalukpong, or Jaigaon).',
      '11:15 AM · Seamless state-fleet handover with zero roadside baggage drag.',
      'Checkpost Rule · Voter ID / Passport / DL verified days early (Aadhaar never used for Sikkim PAP or Bhutan).',
    ],
  },
  {
    id: 'photos',
    tab: 'Page 2 · Photos',
    title: 'Corridor Frames Across the Northeast',
    lines: [
      'First dawn light catching Kanchenjunga from Tiger Hill & Kalimpong ridge.',
      'Yumthang Valley river bends above Lachung & emerald Dawki boat mornings in Meghalaya.',
      'Monastery cliffs in Paro Taktsang & snowy Sela Pass curls toward Tawang.',
    ],
  },
  {
    id: 'moments',
    tab: 'Page 3 · Moments & Story',
    title: 'Mountain Notes & Checkpost Lore',
    lines: [
      'Why Lachen and Lachung branch separately at Chungthang with no lateral road between them.',
      'Why Dawki turns crystal emerald from Oct–Feb while Meghalaya monsoon transforms Sohra waterfalls.',
      'Create your own personalized edition when the Guest E-Book portal launches!',
    ],
  },
] as const

const DIALOGUE_STRIPS = [
  {
    id: 'strip-1',
    episode: 'Strip 01 · The Aadhaar Checkpost Trap',
    lines: [
      { speaker: 'Tara', text: 'Wait—everyone in the city takes Aadhaar photocopy! Why carry Voter ID for Sikkim or Bhutan?' },
      { speaker: 'Chacha', text: 'Aha! Tell the mountain checkpost your Aadhaar joke and watch the barrier wave goodbye!' },
      { speaker: 'Pahadi Host', text: 'Sikkim PAP & Bhutan entry require original Voter ID, Passport, or DL (Passport/Voter ID for Bhutan)—we verify it before you fly.' },
    ],
  },
  {
    id: 'strip-2',
    episode: 'Strip 02 · The Chungthang & Dawki Myth-Buster',
    lines: [
      { speaker: 'Chacha', text: 'Back in my youth, I hopped straight from Lachen to Lachung in 20 minutes—and swam Dawki in July!' },
      { speaker: 'Tara', text: 'Wait really?! Can our cab actually take that Lachen–Lachung shortcut?!' },
      { speaker: 'Pahadi Host', text: 'Even mountain yaks turn back at Chungthang—zero lateral road! And for crystal-clear Dawki water, aim for Oct–Feb.' },
    ],
  },
] as const

const COMMUNITY_SHOWCASE = [
  {
    title: 'The Sharma Family · North Sikkim 6D',
    corridor: 'IXB → Gangtok → Chungthang → Lachen & Lachung',
    highlight: 'Owned SK hill SUVs arranged cleanly with Gangtok acclimatization.',
    image: '/images/circuits/yumthang-valley.webp',
  },
  {
    title: 'The Banerjee Crew · Meghalaya & Dawki',
    corridor: 'GAU → Shillong → Cherrapunji → Nongriat & Dawki',
    highlight: 'Early morning emerald river boat slot & overnight root-bridge pacing.',
    image: '/images/regions/region-meghalaya.webp',
  },
  {
    title: 'The Kulkarni Retreat · Bhutan & Paro',
    corridor: 'IXB → Jaigaon → Thimphu → Punakha → Paro Taktsang',
    highlight: 'Pre-cleared border permits with smooth Bhutan fleet handover.',
    image: '/images/regions/region-bhutan.webp',
  },
] as const

export function ChroniclesPage() {
  const [ebookPageIdx, setEbookPageIdx] = useState(0)
  const activeBookPage = EBOOK_PAGES[ebookPageIdx]

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="border-b border-hairline pb-7">
          <span className="font-mono-tag text-xs text-brass-deep">
            STORIES · PAHADNAMA E-BOOK · ANIMATED SERIES HUB
          </span>
          <h1 className="font-display mt-1.5 text-4xl font-normal text-forest sm:text-5xl">
            Pahadnama Chronicles 📖
          </h1>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-forest-secondary sm:text-base">
            Field notes across the entire Northeast &amp; Bhutan, a readable sample of our personalized Pahadnama E-Book, and character dialogue strips from our upcoming Trio Animated Series.
          </p>
        </div>

        {/* Readable Pahadnama E-Book Sample */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FrameBrassCorners className="rounded-[8px] border border-hairline bg-parchment p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
                <span className="font-mono-tag text-xs text-brass-deep">
                  SAMPLE READER · THE SHARMA PAHADNAMA
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {EBOOK_PAGES.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={idx === ebookPageIdx}
                      onClick={() => setEbookPageIdx(idx)}
                      className={`min-h-10 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold ${
                        idx === ebookPageIdx
                          ? 'bg-forest text-parchment'
                          : 'border border-hairline bg-parchment-deep text-forest-secondary'
                      }`}
                    >
                      {p.tab}
                    </button>
                  ))}
                </div>
              </div>

              <h2 className="font-display mt-5 text-3xl text-forest">{activeBookPage.title}</h2>
              <ul className="mt-4 space-y-3">
                {activeBookPage.lines.map((line) => (
                  <li
                    key={line}
                    className="rounded-[8px] border border-hairline bg-parchment-deep/45 px-4 py-3 text-sm leading-relaxed text-forest"
                  >
                    {line}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                <Link
                  to="/login"
                  className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 py-2 text-xs font-semibold text-parchment hover:opacity-90"
                >
                  Join Waitlist to Create Yours →
                </Link>
                <Link
                  to="/atlas"
                  className="text-xs font-semibold text-brass-deep underline underline-offset-4"
                >
                  Build a Route for Your E-Book
                </Link>
              </div>
            </FrameBrassCorners>
          </div>

          {/* 3-Character Dialogue Strips Bridging to Animated Series & /quest */}
          <div className="space-y-4 lg:col-span-5">
            <div className="relative overflow-hidden rounded-[8px] border border-brass bg-forest p-5 text-parchment">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tag text-xs text-[#E2B459]">
                  3-CHARACTER ANIMATED SERIES
                </span>
                <div className="flex items-end -space-x-1" aria-hidden="true">
                  <TrioTaraSvg variant="bust" className="h-9 w-auto" />
                  <TrioChachaSvg variant="bust" className="h-10 w-auto" />
                  <TrioPahadiHostSvg variant="bust" className="h-10 w-auto" />
                </div>
              </div>
              <h2 className="font-display mt-2 text-2xl text-parchment">
                Tara × Chacha × Pahadi Host
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-parchment/85">
                Every Northeast travel myth answered with humor—watch Tara, Chacha, and our Pahadi Host reveal real ground truths before jumping into Pahadnama Quest!
              </p>
              <Link
                to="/quest"
                className="mt-4 inline-flex min-h-11 items-center rounded-full bg-parchment px-5 py-2 text-xs font-semibold text-forest"
              >
                Play Pahadnama Quest &amp; Unlock Codes →
              </Link>
            </div>

            {DIALOGUE_STRIPS.map((strip) => (
              <div key={strip.id} className="rounded-[8px] border border-hairline bg-parchment-deep/45 p-4">
                <span className="font-mono-tag text-xs text-brass-deep">{strip.episode}</span>
                <div className="mt-2.5 divide-y divide-hairline">
                  {strip.lines.map((row) => (
                    <div key={row.text} className="py-2 text-xs">
                      <span className="font-semibold text-forest">{row.speaker}: </span>
                      <span className="text-forest-secondary">{row.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Trio Showcase */}
        <div className="mt-10">
          <TrioInteractiveStage />
        </div>

        {/* Community Pahadnamas Showcase */}
        <div className="mt-12">
          <h2 className="font-display text-3xl text-forest">Featured Corridor Pahadnamas</h2>
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
            {COMMUNITY_SHOWCASE.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-[8px] border border-hairline bg-parchment">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  width={800}
                  height={500}
                  className="h-44 w-full object-cover"
                />
                <div className="p-4">
                  <span className="font-mono-tag text-xs text-brass-deep">{item.corridor}</span>
                  <h3 className="font-display mt-1 text-xl text-forest">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-forest-secondary">{item.highlight}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Authentic Regional Field Notes */}
        <div className="mt-12">
          <h2 className="font-display text-3xl text-forest">Authentic Road &amp; Permit Field Notes</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TRAIL_GUIDES.slice(0, 6).map((guide) => (
              <article key={guide.id} className="rounded-[8px] border border-hairline bg-parchment-deep/35 p-4">
                <span className="font-mono-tag text-xs text-brass-deep">
                  {guide.region} · {guide.altitude}
                </span>
                <h3 className="font-display mt-1 text-2xl text-forest">{guide.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-forest-secondary">{guide.summary}</p>
                <p className="font-mono-tag mt-3 border-t border-hairline pt-2 text-xs text-forest">
                  {guide.permitNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
