import { useState, type PointerEvent } from 'react'
import { PAHAD_HOSTS, type HostId, type PahadiHostProfile } from '../data/pahadiHosts'
import { buildWhatsAppUrl } from '../data/siteConfig'

const TRIP_FIT_PILLS = [
  { label: 'Meghalaya & Offbeat Stories', target: 'sujal' as const, note: 'Root bridges, Dawki & calm pacing' },
  { label: 'North Sikkim & High Passes', target: 'bhaskar' as const, note: 'Gurudongmar, Zero Point & Arunachal ILP' },
  { label: 'Bhutan & Family Pacing', target: 'sujal' as const, note: 'Jaigaon escapes & tea-country comfort' },
  { label: 'Owned Fleet & Group Ops', target: 'bhaskar' as const, note: 'WB–SK swaps, SUVs & Urbania coaches' },
] as const

interface HostsBridgeSectionProps {
  hosts?: readonly PahadiHostProfile[]
}

export function HostsBridgeSection({ hosts = PAHAD_HOSTS }: HostsBridgeSectionProps) {
  const [hoveredHost, setHoveredHost] = useState<HostId | null>(null)
  const [lockedHost, setLockedHost] = useState<HostId | null>(null)
  const [tiltByHost, setTiltByHost] = useState<Record<HostId, { rx: number; ry: number }>>({
    sujal: { rx: 0, ry: 0 },
    bhaskar: { rx: 0, ry: 0 },
  })

  const focusedHostId = hoveredHost ?? lockedHost

  const handleCardPointerMove = (hostId: HostId, event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    setTiltByHost((prev) => ({
      ...prev,
      [hostId]: { rx: Number((-py * 6).toFixed(2)), ry: Number((px * 8).toFixed(2)) },
    }))
  }

  const resetCardTilt = (hostId: HostId) => {
    setTiltByHost((prev) => ({
      ...prev,
      [hostId]: { rx: 0, ry: 0 },
    }))
  }

  return (
    <section
      id="hosts-bridge"
      aria-labelledby="hosts-bridge-heading"
      className="border-t border-brass/30 bg-forest py-20 text-parchment md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-brass/25 pb-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="hosts-bridge-heading"
              className="font-display text-[clamp(2.2rem,4.6vw,3.7rem)] leading-[1.03] font-normal tracking-[-0.02em] text-parchment"
            >
              Meet Your Pahadi Hosts
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-parchment/85">
              Experience curation meets owned ground fleet—hover or tap Sujal or Bhaskar to match your Northeast corridor.
            </p>
          </div>

          {/* Traya-Style 1-Tap Trip Fit Selector */}
          <div className="flex flex-wrap items-center gap-2">
            {TRIP_FIT_PILLS.map((pill) => {
              const isMatched = lockedHost === pill.target
              return (
                <button
                  key={pill.label}
                  type="button"
                  onClick={() => setLockedHost(pill.target)}
                  className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                    isMatched
                      ? 'border border-brass bg-parchment text-forest font-semibold'
                      : 'apple-glass-dark text-parchment/90 hover:border-brass'
                  }`}
                >
                  {pill.label}
                </button>
              )
            })}
            {lockedHost && (
              <button
                type="button"
                onClick={() => setLockedHost(null)}
                className="min-h-10 cursor-pointer rounded-full border border-parchment/25 px-3 py-1.5 text-xs text-parchment/80 hover:text-parchment"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* AAA Dual-Pillar Character Selector Stage */}
        <div
          onMouseLeave={() => setHoveredHost(null)}
          className="hud-grid-bg relative mt-8 overflow-hidden rounded-[22px] border border-brass/40 bg-[#07140B] p-4 sm:p-6"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
            {hosts.map((host) => {
              const isFocused = focusedHostId === host.id
              const isLocked = lockedHost === host.id
              const isDimmed = focusedHostId !== null && !isFocused
              const isAmber = host.accent === 'amber'
              const tilt = tiltByHost[host.id]

              const rimClasses = isAmber
                ? isFocused
                  ? 'border-[#B8862D] shadow-[0_0_42px_-10px_rgba(184,134,45,0.55)]'
                  : 'border-parchment/15 hover:border-[#B8862D]/70'
                : isFocused
                  ? 'border-[#2FA67C] shadow-[0_0_42px_-10px_rgba(47,166,124,0.5)]'
                  : 'border-parchment/15 hover:border-[#2FA67C]/70'

              return (
                <button
                  key={host.id}
                  type="button"
                  data-selected={isFocused}
                  aria-pressed={isLocked}
                  onMouseEnter={() => setHoveredHost(host.id)}
                  onFocus={() => setHoveredHost(host.id)}
                  onPointerMove={(e) => handleCardPointerMove(host.id, e)}
                  onPointerLeave={() => resetCardTilt(host.id)}
                  onClick={() => setLockedHost((prev) => (prev === host.id ? null : host.id))}
                  style={{
                    transform: isFocused
                      ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                      : undefined,
                  }}
                  className={`group relative flex min-h-[420px] cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] border bg-[#0B1C11]/90 p-5 text-left transition-all duration-300 ease-out sm:min-h-[460px] sm:p-6 ${
                    isFocused
                      ? 'lg:flex-[1.35]'
                      : isDimmed
                        ? 'opacity-55 lg:flex-[0.82]'
                        : 'lg:flex-1'
                  } ${rimClasses}`}
                >
                  {/* Top Tactical HUD Strip */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-tag rounded-full border px-3 py-1 text-[10px] font-semibold tracking-wider ${
                        isAmber
                          ? 'border-[#B8862D]/65 bg-[#B8862D]/15 text-[#E2B459]'
                          : 'border-[#2FA67C]/65 bg-[#2FA67C]/15 text-[#67D9B1]'
                      }`}
                    >
                      {host.codename}
                    </span>

                    {isLocked && (
                      <span className="font-mono-tag rounded-full bg-parchment px-2.5 py-1 text-[10px] font-bold text-forest">
                        ACTIVE PAHADI HOST
                      </span>
                    )}
                  </div>

                  {/* Living Portrait with Desaturated Default -> Full Color + Sheen on Hover */}
                  <div className="relative my-3 flex flex-1 items-center justify-center overflow-hidden rounded-[14px] bg-forest">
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
                      className={`living-portrait-idle h-64 w-full max-w-[300px] object-cover object-top mix-blend-screen transition-all duration-500 sm:h-72 ${
                        isFocused
                          ? 'grayscale-0 brightness-105 contrast-105'
                          : 'grayscale-[45%] brightness-90'
                      }`}
                    />
                    {/* Dynamic Light-Sheen Sweep */}
                    <div
                      aria-hidden="true"
                      className="character-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-28 bg-linear-to-r from-transparent via-white/30 to-transparent"
                    />
                  </div>

                  {/* Glassmorphic Bottom HUD Panel */}
                  <div className="apple-glass-dark relative z-10 rounded-[14px] p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display text-3xl font-normal text-parchment">
                          {host.name}
                        </h3>
                        <p
                          className={`font-mono-tag text-[11px] ${
                            isAmber ? 'text-[#E2B459]' : 'text-[#67D9B1]'
                          }`}
                        >
                          {host.role}
                        </p>
                      </div>
                      <span className="font-mono-tag text-[11px] text-parchment/70">
                        {isFocused ? 'Selected' : 'Hover / Tap'}
                      </span>
                    </div>

                    {/* Expanded Bio + 3 Animated Stat Bars + Ability Tags */}
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isFocused ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-xs leading-relaxed text-parchment/90 sm:text-sm">
                          {host.bio}
                        </p>

                        <div className="mt-3 space-y-2">
                          {host.stats.map((stat) => (
                            <div key={stat.label}>
                              <div className="flex justify-between font-mono-tag text-[10px] text-parchment/80">
                                <span>{stat.label}</span>
                                <span>{stat.value}/100</span>
                              </div>
                              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-parchment/15">
                                <div
                                  className={`h-full rounded-full transition-all duration-500 ${
                                    isAmber ? 'bg-[#E2B459]' : 'bg-[#67D9B1]'
                                  }`}
                                  style={{ width: isFocused ? `${stat.value}%` : '0%' }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {host.abilities.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono-tag rounded-full border border-parchment/25 bg-forest/70 px-2.5 py-1 text-[10px] text-parchment"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Direct WhatsApp Bridge for Locked / Active Host */}
          <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-[14px] border border-parchment/15 bg-[#0C2114] px-5 py-3.5 sm:flex-row sm:items-center">
            <p className="text-xs text-parchment/85 sm:text-sm">
              {lockedHost
                ? `${hosts.find((h) => h.id === lockedHost)?.name} is locked in as your Pahadi Host (${hosts.find((h) => h.id === lockedHost)?.desk}).`
                : 'Click or tap either Pahadi Host card to lock them in for a direct WhatsApp route check.'}
            </p>
            <a
              href={buildWhatsAppUrl(
                `Hello Pahadnama desk, I would like to plan my journey with ${
                  lockedHost ? hosts.find((h) => h.id === lockedHost)?.name : 'a Pahadi Host'
                }.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center rounded-full bg-parchment px-5 py-2 text-xs font-semibold text-forest transition-opacity hover:opacity-90"
            >
              Chat with {lockedHost ? hosts.find((h) => h.id === lockedHost)?.name : 'Pahadi Host'} →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
