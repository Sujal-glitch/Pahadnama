const CORRIDOR_PILLS = [
  { name: 'Sikkim Hill Corridors', sub: 'Gangtok · Lachen · Lachung' },
  { name: 'Darjeeling Tea & Ridge', sub: 'Tiger Hill · Singalila · Mirik' },
  { name: 'Kalimpong Pine Loops', sub: 'Tinchuley · Takdah · Lava' },
  { name: 'Bhutan Overland Gate', sub: 'Phuentsholing · Paro · Thimphu' },
  { name: 'Meghalaya Living Trails', sub: 'Shillong · Sohra · Dawki' },
  { name: 'Arunachal Frontier', sub: 'Dirang · Sela Pass · Tawang' },
] as const

const NETWORK_PILLS = [
  { name: 'Siliguri Gateway Desk', sub: 'IXB & NJP Pickups' },
  { name: 'Gangtok Hill Fleet Union', sub: 'SK Terrain SUVs' },
  { name: 'Darjeeling Luxury Taxi Assoc.', sub: 'WB Hill Operations' },
  { name: 'Manebhanjan 4x4 Network', sub: 'Singalila Ridge' },
  { name: 'Rangpo & Melli Permit Desk', sub: 'State Border Swap' },
  { name: 'Udyam Govt. Recognized', sub: 'Registered Hospitality' },
] as const

function MarqueeRow({
  label,
  items,
  reverse = false,
}: {
  label: string
  items: readonly { name: string; sub: string }[]
  reverse?: boolean
}) {
  return (
    <div className="space-y-2.5">
      <p className="font-mono-tag text-center text-[11px] font-semibold tracking-[0.14em] text-forest-secondary uppercase">
        {label}
      </p>
      <div
        className="advisory-marquee overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div className={reverse ? 'advisory-marquee-track-reverse' : 'advisory-marquee-track'}>
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className={`flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6 ${
                dupIdx === 1 ? 'advisory-marquee-duplicate' : ''
              }`}
            >
              {items.map((item) => (
                <div
                  key={`${dupIdx}-${item.name}`}
                  className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-full border border-hairline bg-parchment px-4 py-2"
                >
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M2 15L7.5 6L11.5 11.5L14.5 8L18 15H2Z" stroke="#11321B" strokeWidth="1.5" />
                    <circle cx="14.5" cy="5" r="1.5" fill="#B8862D" />
                  </svg>
                  <div className="leading-tight">
                    <span className="block text-xs font-semibold whitespace-nowrap text-forest">
                      {item.name}
                    </span>
                    <span className="font-mono-tag block text-[10px] whitespace-nowrap text-forest-secondary">
                      {item.sub}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function CorridorPartnerMarquee({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`${compact ? 'mt-5 pt-5' : 'mt-10 pt-8'} space-y-5 border-t border-hairline`}>
      <p className="font-display text-center text-xl font-normal text-forest sm:text-2xl">
        Regional Corridors &amp; Local Ground Networks
      </p>
      <MarqueeRow label="Eastern Himalaya & North-East Corridors" items={CORRIDOR_PILLS} />
      <MarqueeRow label="Local Fleet Unions & Ground Operations" items={NETWORK_PILLS} reverse />
    </div>
  )
}
