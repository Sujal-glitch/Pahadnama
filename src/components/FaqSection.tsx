import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FAQ_KNOWLEDGE_BASE } from '../data/faqKnowledgeBase'
import { VERIFIED_FAQS } from '../data/faqs'

const TOP_HOME_FAQS = VERIFIED_FAQS.slice(0, 4)

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(TOP_HOME_FAQS[0].id)

  return (
    <section
      id="verified-faqs"
      aria-labelledby="verified-faqs-heading"
      className="border-t border-hairline bg-parchment-deep/45 py-20 text-forest md:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-hairline pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="verified-faqs-heading"
              className="font-display text-[clamp(2.1rem,4.5vw,3.4rem)] leading-[1.03] font-normal tracking-[-0.02em] text-forest"
            >
              Quick Mountain Answers
            </h2>
            <p className="mt-2 max-w-[54ch] text-base leading-relaxed text-forest-secondary">
              Clear rules on permits, cabs, and checkposts—explore all {FAQ_KNOWLEDGE_BASE.length} solved questions inside our FAQ Hub.
            </p>
          </div>

          <Link
            to="/faq"
            className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-forest px-6 py-3 text-xs font-semibold whitespace-nowrap text-parchment transition-opacity hover:opacity-90"
          >
            Search All {FAQ_KNOWLEDGE_BASE.length} FAQs →
          </Link>
        </div>

        <div className="mt-6 divide-y divide-hairline rounded-[16px] border border-hairline bg-parchment">
          {TOP_HOME_FAQS.map((faq) => {
            const isOpen = openId === faq.id
            return (
              <div key={faq.id} className="px-5 py-2 sm:px-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenId((prev) => (prev === faq.id ? '' : faq.id))}
                  className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 py-3 text-left"
                >
                  <span className="text-sm font-semibold text-forest sm:text-base">
                    {faq.question}
                  </span>
                  <span aria-hidden="true" className="font-mono-tag shrink-0 text-sm text-brass-deep">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    className="pb-4 text-sm leading-relaxed text-forest-secondary"
                  >
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
