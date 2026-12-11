import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { PageShell } from '../components/PageShell'
import {
  FAQ_CATEGORIES,
  FAQ_KNOWLEDGE_BASE,
  type FaqCategoryId,
} from '../data/faqKnowledgeBase'
import { buildWhatsAppUrl } from '../data/siteConfig'

const QUICK_PROMPTS = [
  'Is Aadhaar accepted for Sikkim?',
  'Can Swift Dzire go to Gurudongmar?',
  'When is Nathula closed?',
  'Bhutan SDF per night',
  'Living root bridge overnight stay',
  'Safe trip for elderly parents',
] as const

export function FaqPage() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '')
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>('All')

  // Inject SEO / GEO FAQPage JSON-LD for Google & AI search crawlers
  useEffect(() => {
    const prevTitle = document.title
    document.title = `100+ Sikkim, Darjeeling & North-East Travel FAQs | Pahadnama Journeys`
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'pahadnama-faq-jsonld'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_KNOWLEDGE_BASE.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: entry.answer,
        },
      })),
    })
    document.head.appendChild(script)
    return () => {
      document.title = prevTitle
      script.remove()
    }
  }, [])

  const matchedFaqs = useMemo(() => {
    const terms = query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter((t) => t.length > 1)

    const filtered = FAQ_KNOWLEDGE_BASE.filter((entry) => {
      if (activeCategory !== 'All' && entry.category !== activeCategory) return false
      if (terms.length === 0) return true
      const haystack = `${entry.question} ${entry.answer} ${entry.category} ${entry.tags.join(' ')}`.toLowerCase()
      return terms.every((term) => haystack.includes(term))
    })

    return filtered
  }, [query, activeCategory])

  const handleCopyAnswer = async (q: string, a: string) => {
    try {
      await navigator.clipboard.writeText(`${q}\n${a} — Pahadnama Journeys`)
      toast.success('Answer copied to clipboard.')
    } catch {
      toast.success('Ready to share with your group.')
    }
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-3 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* ChatGPT-Style Search Header */}
        <div className="rounded-[22px] border border-brass/40 bg-forest p-6 text-parchment shadow-xl sm:p-10">
          <span className="apple-glass-dark font-mono-tag inline-block rounded-full px-3.5 py-1 text-xs text-[#E2B459]">
            PAHADNAMA KNOWLEDGE HUB · {FAQ_KNOWLEDGE_BASE.length} VERIFIED ANSWERS
          </span>
          <h1 className="font-display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.04] font-normal text-parchment">
            Ask Anything About Sikkim, Darjeeling &amp; North-East Travel
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-parchment/85 sm:text-base">
            Instant permit rules, Chungthang split realities, cab clearances, Bhutan SDF, and family pacing—checked directly by Pahadi Hosts.
          </p>

          {/* ChatGPT-Style Keyword Search Box */}
          <div className="mt-6 rounded-[18px] border border-parchment/25 bg-parchment p-2 shadow-lg">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label htmlFor="faq-hub-search" className="sr-only">
                Search 100+ mountain travel questions
              </label>
              <input
                id="faq-hub-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask a question or type keywords (e.g. Aadhaar, Dzire Gurudongmar, Nathula Monday, Bhutan SDF)..."
                className="min-h-12 flex-1 rounded-[12px] bg-transparent px-4 py-2 text-sm text-forest placeholder:text-forest-secondary/65 focus:outline-none sm:text-base"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="min-h-10 cursor-pointer rounded-full border border-hairline px-4 text-xs font-semibold text-forest-secondary hover:border-brass"
                >
                  Clear
                </button>
              )}
              <Link
                to="/journeys"
                className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-forest px-5 text-xs font-semibold text-parchment"
              >
                Explore Packages →
              </Link>
            </div>
          </div>

          {/* Quick Prompt Chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => {
                  setActiveCategory('All')
                  setQuery(prompt.replace(/[?]/g, ''))
                }}
                className="apple-glass-dark min-h-9 cursor-pointer rounded-full px-3.5 py-1 text-xs text-parchment/90 transition-colors hover:border-brass"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {FAQ_CATEGORIES.map((category) => {
            const active = category === activeCategory
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-forest bg-forest text-parchment'
                    : 'border-hairline bg-parchment text-forest-secondary hover:border-brass hover:text-forest'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <p className="font-mono-tag mt-5 text-xs text-brass-deep">
          Showing {matchedFaqs.length} of {FAQ_KNOWLEDGE_BASE.length} verified answers
        </p>

        {/* Results */}
        {matchedFaqs.length === 0 ? (
          <div className="mt-4 rounded-[16px] border border-hairline bg-parchment-deep/50 p-6 text-center">
            <h2 className="font-display text-2xl text-forest">
              No exact match for &ldquo;{query}&rdquo;
            </h2>
            <p className="mt-1.5 text-sm text-forest-secondary">
              Ask a Pahadi Host directly on WhatsApp and get a real answer in minutes.
            </p>
            <a
              href={buildWhatsAppUrl(`Hello Pahadi Host, quick question: ${query}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-forest px-6 text-xs font-semibold text-parchment"
            >
              Ask Pahadi Host on WhatsApp →
            </a>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {matchedFaqs.map((entry) => (
              <article
                key={entry.id}
                className="flex flex-col justify-between rounded-[16px] border border-hairline bg-parchment p-5 transition-colors hover:border-brass/75"
              >
                <div>
                  <span className="font-mono-tag text-[11px] font-medium text-brass-deep">
                    {entry.category}
                  </span>
                  <h2 className="font-display mt-1.5 text-xl leading-snug text-forest">
                    {entry.question}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-forest-secondary">
                    {entry.answer}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-hairline/70 pt-3">
                  <button
                    type="button"
                    onClick={() => handleCopyAnswer(entry.question, entry.answer)}
                    className="min-h-9 cursor-pointer text-xs font-semibold text-forest hover:underline"
                  >
                    Copy Answer
                  </button>
                  <a
                    href={buildWhatsAppUrl(`Hello Pahadi Host, asking about: ${entry.question}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tag text-xs font-medium text-brass-deep hover:underline"
                  >
                    Ask Pahadi Host →
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  )
}
