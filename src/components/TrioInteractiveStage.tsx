import { useState } from 'react'
import { TrioChachaSvg, TrioPahadiHostSvg, TrioTaraSvg } from '../assets/trio'

export type TrioMemberId = 'tara' | 'chacha' | 'host'

interface TrioMemberMeta {
  id: TrioMemberId
  name: string
  tagline: string
  shortTagline: string
  catchphrase: string
  groundTruth: string
}

const TRIO_MEMBERS: readonly TrioMemberMeta[] = [
  {
    id: 'tara',
    name: 'Tara',
    tagline: 'Curious Mountain Explorer',
    shortTagline: 'Curious Lens',
    catchphrase: '“Wait—Aadhaar doesn’t work in Sikkim or Bhutan?!”',
    groundTruth:
      'Asks every 2 AM question travellers hesitate to ask—from Dawki water clarity to child oxygen readiness.',
  },
  {
    id: 'chacha',
    name: 'Chacha',
    tagline: 'Laughing Storyteller Uncle',
    shortTagline: 'Storyteller',
    catchphrase: '“A 20-minute shortcut from Lachen to Lachung? Even mountain yaks turn back at Chungthang!”',
    groundTruth:
      'Roasts tourist myths & four-middleman portal chains with pure Himalayan warmth and wit.',
  },
  {
    id: 'host',
    name: 'Pahadi Host',
    tagline: 'Owned Fleet & Permit Captain',
    shortTagline: 'Route Captain',
    catchphrase: '“Rangpo swap, Arunachal ILP, and Bhutan SDF cleared days before you land.”',
    groundTruth:
      'Settles every route with real WB/SK/NE dispatch facts, zero hidden fees, and 1-tap Coach guidance.',
  },
] as const

interface TrioInteractiveStageProps {
  compact?: boolean
}

export function TrioInteractiveStage({ compact = false }: TrioInteractiveStageProps) {
  const [activeId, setActiveId] = useState<TrioMemberId>('tara')
  const activeMember = TRIO_MEMBERS.find((m) => m.id === activeId) ?? TRIO_MEMBERS[0]

  return (
    <div className="mx-auto max-w-2xl rounded-[18px] border border-brass/45 bg-forest-secondary/55 p-4 text-parchment sm:p-5">
      <div className={`grid grid-cols-3 items-end gap-2 sm:gap-4 ${compact ? 'pt-1' : 'pt-2'}`}>
        {TRIO_MEMBERS.map((member) => {
          const isSelected = member.id === activeId
          const figureClass = compact ? 'h-24 w-auto sm:h-28' : 'h-28 w-auto sm:h-36'
          return (
            <button
              key={member.id}
              type="button"
              aria-pressed={isSelected}
              onMouseEnter={() => setActiveId(member.id)}
              onFocus={() => setActiveId(member.id)}
              onClick={() => setActiveId(member.id)}
              className={`group/trio flex cursor-pointer flex-col items-center rounded-[14px] border px-2 pt-3 pb-2.5 text-center transition-all duration-200 ${
                isSelected
                  ? 'border-[#E2B459] bg-forest shadow-[0_12px_28px_-14px_rgba(226,180,89,0.5)]'
                  : 'border-parchment/15 bg-forest/55 opacity-85 hover:border-brass/60 hover:opacity-100'
              }`}
            >
              <div className="flex items-end justify-center">
                {member.id === 'tara' ? (
                  <TrioTaraSvg variant="full" className={figureClass} />
                ) : member.id === 'chacha' ? (
                  <TrioChachaSvg variant="full" className={figureClass} />
                ) : (
                  <TrioPahadiHostSvg variant="full" className={figureClass} />
                )}
              </div>
              <span className="font-display mt-2 text-lg leading-none text-parchment sm:text-xl">
                {member.name}
              </span>
              <span className="font-mono-tag mt-0.5 text-[9px] text-[#E2B459] sm:text-[10px]">
                {compact ? member.shortTagline : member.tagline}
              </span>
            </button>
          )
        })}
      </div>

      {/* Live Personality Card & Catchphrase */}
      <div className="mt-3.5 rounded-[12px] border border-brass/35 bg-forest/90 px-4 py-3 text-left">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tag text-[10px] font-semibold text-[#E2B459] uppercase">
            {activeMember.name} · {activeMember.tagline}
          </span>
          <span className="font-mono-tag text-[10px] text-parchment/65">
            Tap / Hover Any Character
          </span>
        </div>
        <p className="font-display mt-1 text-lg leading-snug text-parchment sm:text-xl">
          {activeMember.catchphrase}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-parchment/85">
          {activeMember.groundTruth}
        </p>
      </div>
    </div>
  )
}
