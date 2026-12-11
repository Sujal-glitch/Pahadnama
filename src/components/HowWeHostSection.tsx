import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState } from 'react'

interface HostStoryCard {
  id: string
  title: string
  line: string
  tag: string
  image: string
  alt: string
}

const HOST_CARDS: readonly HostStoryCard[] = [
  {
    id: 'rangpo-border',
    title: 'One Desk Across Every State Border',
    line: 'WB, Sikkim, Bhutan & NE cabs coordinated smoothly by our desk—zero roadside drama.',
    tag: 'Siliguri · Gangtok · GAU Sync',
    image: '/images/gateway-sikkim.webp',
    alt: 'Mountain switchbacks and prayer flags along the Eastern Himalayan highway',
  },
  {
    id: 'upfront-rupee',
    title: 'Every Permit & Extra Declared Upfront',
    line: 'Bhutan SDF, Arunachal ILP, Nathula, and Zero Point extras explained clearly before ₹1.',
    tag: 'Zero Hidden Extras',
    image: '/images/circuits/yumthang-valley.webp',
    alt: 'Yumthang Valley river and snow peaks in North Sikkim',
  },
  {
    id: 'honest-mountains',
    title: 'Honest Mountain Realities',
    line: 'When snow closes a pass, our local ops desk alerts you early and pivots smoothly.',
    tag: 'Live Road Support',
    image: '/images/hero-kanchenjunga.webp',
    alt: 'Sunrise over snow-covered Kanchenjunga Himalayan ridges',
  },
  {
    id: 'whatsapp-host',
    title: 'Personal Pahadi Host on WhatsApp',
    line: 'One dedicated Pahadi representative from pickup to drop—zero call-center bots.',
    tag: 'Direct Human Desk',
    image: '/images/circuits/himalayan-homestay.webp',
    alt: 'Warm mountain homestay timber balcony overlooking misty valleys',
  },
] as const

const DIRECT_PROOFS = [
  '100% transparent estimation before booking',
  'Owned WB & SK fleet + direct NE ground ops',
  'Dedicated Pahadi Host Coach on call',
] as const

export function HowWeHostSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: false,
  })
  const [selectedIdx, setSelectedIdx] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIdx(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  const scrollTo = (idx: number) => {
    emblaApi?.scrollTo(idx)
  }

  return (
    <section
      id="how-we-host"
      aria-labelledby="how-we-host-heading"
      className="overflow-hidden border-t border-hairline bg-parchment py-20 text-forest md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-7 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2
              id="how-we-host-heading"
              className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.03] font-normal tracking-[-0.02em] text-forest"
            >
              How We Host Every Mountain Mile
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-forest-secondary">
              Rooted in Siliguri &amp; Gangtok, commanding direct ground ops across all 6 Northeast &amp; Bhutan corridors—zero broker layers.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous hosting story"
              onClick={() => emblaApi?.scrollPrev()}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-hairline bg-parchment text-forest transition-colors duration-150 hover:border-brass"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next hosting story"
              onClick={() => emblaApi?.scrollNext()}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-hairline bg-parchment text-forest transition-colors duration-150 hover:border-brass"
            >
              →
            </button>
          </div>
        </div>

        {/* 3 Clean Inline "Why Direct Beats Brokers" Proofs */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {DIRECT_PROOFS.map((proof) => (
            <span
              key={proof}
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-parchment-deep/65 px-4 py-2 text-xs font-semibold text-forest"
            >
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-forest text-[10px] text-parchment">
                ✓
              </span>
              <span>{proof}</span>
            </span>
          ))}
        </div>

        {/* Peeking Horizontal Carousel */}
        <div ref={emblaRef} className="mt-7 cursor-grab overflow-visible active:cursor-grabbing">
          <div className="flex gap-5">
            {HOST_CARDS.map((card) => (
              <article
                key={card.id}
                className="group relative min-w-[82%] shrink-0 overflow-hidden rounded-[18px] border border-hairline bg-forest sm:min-w-[58%] lg:min-w-[44%]"
              >
                <div className="relative h-80 w-full overflow-hidden sm:h-96">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    width={960}
                    height={640}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(17, 50, 27, 0.96) 12%, rgba(17, 50, 27, 0.56) 54%, rgba(17, 50, 27, 0.14) 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <span className="apple-glass-dark font-mono-tag inline-block rounded-full px-3 py-1 text-[11px] font-medium text-[#E2B459]">
                      {card.tag}
                    </span>
                    <h3 className="font-display mt-3 text-2xl leading-tight font-normal text-parchment sm:text-3xl">
                      {card.title}
                    </h3>
                    <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-parchment/90">
                      {card.line}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Pill Progress Indicators */}
        <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Hosting card slides">
          {HOST_CARDS.map((card, idx) => {
            const active = idx === selectedIdx
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${card.title}`}
                onClick={() => scrollTo(idx)}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-200 ${
                  active ? 'w-8 bg-forest' : 'w-2.5 bg-hairline hover:bg-brass/70'
                }`}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
