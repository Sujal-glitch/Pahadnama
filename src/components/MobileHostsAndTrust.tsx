import { useState } from 'react'
import { PAHAD_HOSTS } from '../data/pahadiHosts'
import { buildWhatsAppUrl } from '../data/siteConfig'
import { PARTNER_TRUST_SEALS } from '../data/trustSeals'
import { CorridorPartnerMarquee } from './CorridorPartnerMarquee'
import { PahadnamaSeal } from './PahadnamaSeal'

export function MobileHostsAndTrust() {
  const [selectedHost, setSelectedHost] = useState<'sujal' | 'bhaskar' | null>(null)
  const activeHostProfile = selectedHost
    ? PAHAD_HOSTS.find((h) => h.id === selectedHost) ?? null
    : null

  return (
    <>
      {/* Band 3: Meet Your Pahadi Hosts — Mobile AAA Character-Select */}
      <section className="hud-grid-bg -mx-3.5 bg-[#07140B] px-3.5 py-7 text-parchment">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl text-parchment">Meet Your Pahadi Hosts</h2>
          {selectedHost && (
            <button
              type="button"
              onClick={() => setSelectedHost(null)}
              className="text-xs font-medium text-[#E2B459] underline"
            >
              Show Both
            </button>
          )}
        </div>
        <p className="mt-1 text-xs text-parchment/80">
          Tap Sujal (Experience Curator) or Bhaskar (Fleet &amp; Route Ops) for direct Northeast route guidance.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {PAHAD_HOSTS.map((host) => {
            const active = selectedHost === host.id
            const dimmed = selectedHost !== null && !active
            const isAmber = host.accent === 'amber'
            return (
              <button
                key={host.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedHost((prev) => (prev === host.id ? null : host.id))}
                className={`flex cursor-pointer flex-col items-center rounded-[14px] border p-2.5 text-center transition-all duration-300 ${
                  active
                    ? isAmber
                      ? 'scale-[1.02] border-[#B8862D] bg-[#0F2417] shadow-[0_0_24px_-6px_rgba(184,134,45,0.5)]'
                      : 'scale-[1.02] border-[#2FA67C] bg-[#0F2417] shadow-[0_0_24px_-6px_rgba(47,166,124,0.5)]'
                    : dimmed
                      ? 'scale-95 border-parchment/10 opacity-55'
                      : 'border-parchment/20 bg-forest/45'
                }`}
              >
                <div className="h-36 w-full overflow-hidden rounded-[10px] bg-forest">
                  <img
                    src={host.image}
                    alt={host.alt}
                    loading="lazy"
                    style={{
                      maskImage:
                        'radial-gradient(ellipse 84% 90% at 50% 45%, black 66%, transparent 100%)',
                      WebkitMaskImage:
                        'radial-gradient(ellipse 84% 90% at 50% 45%, black 66%, transparent 100%)',
                    }}
                    className={`living-portrait-idle h-full w-full object-cover object-top mix-blend-screen transition-all duration-300 ${
                      active ? 'grayscale-0 brightness-105' : 'grayscale-[40%] brightness-90'
                    }`}
                  />
                </div>
                <p className="font-display mt-2 text-xl text-parchment">{host.name}</p>
                <p
                  className={`font-mono-tag text-[10px] leading-tight ${
                    isAmber ? 'text-[#E2B459]' : 'text-[#67D9B1]'
                  }`}
                >
                  {host.codename}
                </p>
              </button>
            )
          })}
        </div>

        {activeHostProfile && (
          <div className="apple-glass-dark mt-3 rounded-[14px] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono-tag text-[10px] font-semibold text-[#E2B459]">
                ACTIVE PAHADI HOST
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hello Pahadnama desk, I would like to plan my trip with ${activeHostProfile.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tag text-[10px] font-semibold text-parchment underline"
              >
                Chat on WhatsApp →
              </a>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-parchment/95">
              {activeHostProfile.bio}
            </p>
            <div className="mt-2.5 space-y-1.5">
              {activeHostProfile.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="flex justify-between font-mono-tag text-[10px] text-parchment/80">
                    <span>{stat.label}</span>
                    <span>{stat.value}/100</span>
                  </div>
                  <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-parchment/15">
                    <div
                      className="h-full rounded-full bg-[#E2B459]"
                      style={{ width: `${stat.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Band 4: Verified Checkpost Seals + Regional Corridors Marquee */}
      <section className="space-y-3 pt-2">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-2xl text-forest">Ground Credentials &amp; Seals</h2>
          <PahadnamaSeal size={56} />
        </div>
        <div className="no-scrollbar -mx-3.5 flex gap-3 overflow-x-auto px-3.5 pb-1">
          {PARTNER_TRUST_SEALS.map((seal) => (
            <div
              key={seal.id}
              className="flex w-32 shrink-0 flex-col items-center rounded-[12px] border border-hairline bg-parchment p-3 text-center"
            >
              <div className="flex h-14 w-full items-center justify-center rounded-[8px] border border-hairline/70 bg-white px-2">
                <img
                  src={seal.image}
                  alt={seal.alt}
                  className="h-10 w-auto max-w-full object-contain"
                />
              </div>
              <p className="mt-2 text-xs font-semibold leading-tight text-forest">{seal.title}</p>
            </div>
          ))}
        </div>
        <CorridorPartnerMarquee compact />
      </section>
    </>
  )
}
