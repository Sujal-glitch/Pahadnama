import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { TrioTaraSvg } from '../assets/trio'
import { SIGNATURE_PACKAGES, type SignaturePackage } from '../data/packages'

interface VisualSearchShowcaseProps {
  onSelectPackage: (pkg: SignaturePackage) => void
  onOpenQuickPlanner: () => void
}

const TYPING_PROMPTS = [
  'Meghalaya Root Bridges & Dawki...',
  'North Sikkim Snow & Gurudongmar...',
  'Bhutan Overland & Paro Taktsang...',
  'Tawang, Sela Pass & Bum La ILP...',
  'Kaziranga Safari + Shillong Clouds...',
  'Darjeeling Tea Trails & Gangtok...',
] as const

const COLLAGE_FRAMES = [
  {
    src: '/images/regions/region-meghalaya.webp',
    alt: 'Living root bridge in Meghalaya',
    label: 'Meghalaya',
  },
  {
    src: '/images/regions/region-sikkim.webp',
    alt: 'High alpine lake in North Sikkim',
    label: 'North Sikkim',
  },
  {
    src: '/images/regions/region-bhutan.webp',
    alt: 'Paro Taktsang cliff monastery in Bhutan',
    label: 'Bhutan',
  },
  {
    src: '/images/regions/region-arunachal.webp',
    alt: 'Tawang Monastery against snow peaks in Arunachal',
    label: 'Arunachal',
  },
] as const

const PERSONA_CHIPS: readonly { label: string; pkgId: string; tag: string }[] = [
  { label: 'North Sikkim Snow', pkgId: 'pkg-sikkim-north', tag: '17,800 ft' },
  { label: 'Meghalaya & Dawki', pkgId: 'pkg-meghalaya-living', tag: 'Root Bridges' },
  { label: 'Kaziranga + Clouds', pkgId: 'pkg-meghalaya-kaziranga', tag: 'Safari + Falls' },
  { label: 'Bhutan Overland', pkgId: 'pkg-bhutan-valleys', tag: 'Jaigaon Gate' },
  { label: 'Tawang & Sela ILP', pkgId: 'pkg-arunachal-tawang', tag: '13,700 ft' },
  { label: 'Trip with Parents', pkgId: 'pkg-darjeeling-gangtok-classic', tag: 'Gentle Pace' },
] as const

const TARA_CURIOSITY_PROMPTS = [
  'Tara asks: Wait, why does Dawki turn emerald only after Oct?',
  'Tara asks: Why won’t Aadhaar work at Gangtok or Bhutan checkposts?',
  'Tara asks: Why do Lachen and Lachung split separately at Chungthang?',
  'Tara asks: Can parents visit Pelling without 17,000 ft altitude strain?',
] as const

export function VisualSearchShowcase({
  onSelectPackage,
  onOpenQuickPlanner,
}: VisualSearchShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'corridors' | 'host'>('corridors')
  const [query, setQuery] = useState('')
  const [promptIdx, setPromptIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [taraIdx, setTaraIdx] = useState(0)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const currentPrompt = TYPING_PROMPTS[promptIdx]
    const atEnd = charIdx >= currentPrompt.length
    const timer = window.setTimeout(
      () => {
        if (atEnd) {
          setCharIdx(0)
          setPromptIdx((prev) => (prev + 1) % TYPING_PROMPTS.length)
        } else {
          setCharIdx((prev) => prev + 1)
        }
      },
      atEnd ? 1500 : 75
    )
    return () => window.clearTimeout(timer)
  }, [charIdx, promptIdx, inView])

  const placeholderText =
    charIdx > 0 ? TYPING_PROMPTS[promptIdx].slice(0, charIdx) : TYPING_PROMPTS[promptIdx]

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (activeTab === 'host') {
      onOpenQuickPlanner()
      return
    }
    const clean = query.trim()
    if (!clean) {
      onOpenQuickPlanner()
      return
    }
    void navigate(`/journeys?q=${encodeURIComponent(clean)}`)
  }

  const handleChipClick = (pkgId: string) => {
    const match = SIGNATURE_PACKAGES.find((p) => p.id === pkgId)
    if (match) onSelectPackage(match)
  }

  return (
    <section
      ref={sectionRef}
      id="visual-search-atlas"
      aria-labelledby="visual-search-heading"
      className="border-t border-hairline bg-parchment-deep/45 py-16 text-forest md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Photo Mosaic (Desktop) */}
          <div className="hidden grid-cols-2 gap-2.5 lg:col-span-3 lg:grid">
            {COLLAGE_FRAMES.slice(0, 2).map((frame, i) => (
              <div
                key={frame.label}
                className={`relative overflow-hidden rounded-[14px] border border-hairline bg-parchment ${
                  i === 0 ? 'mt-5 h-44' : 'h-48'
                }`}
              >
                <img
                  src={frame.src}
                  alt={frame.alt}
                  loading="lazy"
                  width={400}
                  height={300}
                  className="h-full w-full object-cover"
                />
                <span className="font-mono-tag absolute bottom-2 left-2 rounded-full bg-forest/88 px-2.5 py-0.5 text-[10px] text-parchment">
                  {frame.label}
                </span>
              </div>
            ))}
          </div>

          {/* Center Search & Curiosity Stage */}
          <div className="rounded-[22px] border border-hairline bg-parchment p-5 shadow-[0_18px_42px_-24px_rgba(17,50,27,0.28)] sm:p-8 lg:col-span-6">
            <div className="text-center">
              <span className="font-mono-tag text-[11px] font-semibold text-brass-deep">
                SIX CORRIDORS · ONE OWNED GROUND NETWORK
              </span>
              <h2
                id="visual-search-heading"
                className="font-display mt-1.5 text-[clamp(1.9rem,3.8vw,2.9rem)] leading-[1.06] font-normal text-forest"
              >
                Where in the Northeast are we driving next?
              </h2>
            </div>

            {/* Tabs */}
            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                aria-pressed={activeTab === 'corridors'}
                onClick={() => setActiveTab('corridors')}
                className={`min-h-10 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === 'corridors'
                    ? 'bg-forest text-parchment'
                    : 'border border-hairline bg-parchment-deep/60 text-forest-secondary hover:border-brass'
                }`}
              >
                Explore Corridors
              </button>
              <button
                type="button"
                aria-pressed={activeTab === 'host'}
                onClick={() => setActiveTab('host')}
                className={`min-h-10 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === 'host'
                    ? 'bg-forest text-parchment'
                    : 'border border-hairline bg-parchment-deep/60 text-forest-secondary hover:border-brass'
                }`}
              >
                Ask Pahadi Host <span className="text-brass-deep">· Quick Match</span>
              </button>
            </div>

            {/* Search Input */}
            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
              <label htmlFor="home-corridor-search" className="sr-only">
                Search Northeast and Bhutan corridors
              </label>
              <input
                id="home-corridor-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  activeTab === 'host'
                    ? 'Tell us your month, family size, or comfort pace...'
                    : placeholderText
                }
                className="min-h-12 flex-1 rounded-full border border-hairline bg-parchment-deep/45 px-5 py-2.5 text-sm text-forest placeholder:text-forest-secondary/70 focus:border-brass focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-12 shrink-0 cursor-pointer rounded-full bg-forest px-6 py-2.5 text-xs font-semibold text-parchment transition-opacity hover:opacity-90"
              >
                {activeTab === 'host' ? 'Match My Host →' : 'Explore →'}
              </button>
            </form>

            {/* 6 Instant Curiosity Persona Chips */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {PERSONA_CHIPS.map((chip) => (
                <button
                  key={chip.pkgId}
                  type="button"
                  onClick={() => handleChipClick(chip.pkgId)}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-parchment px-3 py-1 text-xs font-medium text-forest transition-colors hover:border-brass hover:bg-parchment-deep/70"
                >
                  <span>{chip.label}</span>
                  <span className="font-mono-tag text-[10px] text-brass-deep">{chip.tag}</span>
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-3.5 text-xs">
              <button
                type="button"
                onClick={() => setTaraIdx((prev) => (prev + 1) % TARA_CURIOSITY_PROMPTS.length)}
                className="group/trio inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-hairline bg-parchment-deep/65 px-3 py-1.5 text-left text-[11px] font-medium text-forest transition-colors hover:border-brass"
                title="Tap to cycle Tara's mountain curiosity"
              >
                <TrioTaraSvg variant="bust" className="h-6 w-auto shrink-0" />
                <span>{TARA_CURIOSITY_PROMPTS[taraIdx]}</span>
              </button>
              <Link
                to="/atlas"
                className="font-semibold text-brass-deep underline decoration-brass/70 underline-offset-4 hover:text-forest"
              >
                Preview Interactive Atlas Road-Map →
              </Link>
            </div>
          </div>

          {/* Right Photo Mosaic (Desktop) */}
          <div className="hidden grid-cols-2 gap-2.5 lg:col-span-3 lg:grid">
            {COLLAGE_FRAMES.slice(2, 4).map((frame, i) => (
              <div
                key={frame.label}
                className={`relative overflow-hidden rounded-[14px] border border-hairline bg-parchment ${
                  i === 1 ? 'mt-5 h-44' : 'h-48'
                }`}
              >
                <img
                  src={frame.src}
                  alt={frame.alt}
                  loading="lazy"
                  width={400}
                  height={300}
                  className="h-full w-full object-cover"
                />
                <span className="font-mono-tag absolute bottom-2 left-2 rounded-full bg-forest/88 px-2.5 py-0.5 text-[10px] text-parchment">
                  {frame.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
