import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { FrameBrassCorners } from '../assets/pahadnama-brand'
import { TrioChachaSvg, TrioPahadiHostSvg, TrioTaraSvg } from '../assets/trio'
import { PageShell } from '../components/PageShell'
import {
  QUEST_CHALLENGES,
  QUEST_LEADERBOARD,
  QUEST_LORE_LOCKER,
  saveGeneratedQuestCode,
} from '../data/questData'
import { BRAND } from '../data/siteConfig'

export function QuestPage() {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [answeredCorrectly, setAnsweredCorrectly] = useState<Record<string, boolean>>({})
  const [generatedCode, setGeneratedCode] = useState<string>('')

  const activeChallenge = QUEST_CHALLENGES[currentIdx]
  const totalScore = useMemo(
    () =>
      QUEST_CHALLENGES.reduce(
        (sum, item) => sum + (answeredCorrectly[item.id] ? item.points : 0),
        0
      ),
    [answeredCorrectly]
  )
  const completedCount = Object.keys(answeredCorrectly).length

  const handleSelectAnswer = (optionIdx: number) => {
    if (selectedOption !== null) return
    setSelectedOption(optionIdx)
    const isCorrect = optionIdx === activeChallenge.correctIndex
    setAnsweredCorrectly((prev) => ({
      ...prev,
      [activeChallenge.id]: isCorrect,
    }))
    if (isCorrect) {
      toast.success(`+${activeChallenge.points} Quest Points! Clean mountain call.`)
    } else {
      toast.error('Checkpost catch! Read Sujal’s field note below.')
    }
  }

  const handleNextChallenge = () => {
    setSelectedOption(null)
    if (currentIdx < QUEST_CHALLENGES.length - 1) {
      setCurrentIdx((prev) => prev + 1)
    }
  }

  const handleGenerateReward = () => {
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase()
    const code = totalScore >= 750 ? `QUEST-PK${suffix}` : `QUEST-TR${suffix}`
    const credit = totalScore >= 750 ? 1000 : 500
    saveGeneratedQuestCode(code, credit)
    setGeneratedCode(code)
    toast.success(`Unlocked ${code} (₹${credit} indicative credit) — ready to redeem in /atlas!`)
  }

  const handleCopyCode = async () => {
    if (!generatedCode) return
    try {
      await navigator.clipboard.writeText(generatedCode)
      toast.success('Quest reward code copied!')
    } catch {
      toast.success(`Use ${generatedCode} inside /atlas!`)
    }
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Hero Banner */}
        <div className="relative overflow-hidden rounded-[12px] border border-brass/75 bg-forest p-6 text-parchment sm:p-9">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="font-mono-tag text-xs text-[#E2B459]">
                PAHADNAMA QUEST GAME HUB · BROWSER &amp; MOBILE
              </span>
              <h1 className="font-display mt-2 text-4xl leading-tight font-normal text-parchment sm:text-5xl">
                Pahadnama: Chronicles of the Mountain Quest 🏔️
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-parchment/90 sm:text-base">
                Clear 4 real Himalayan permit &amp; road checks, climb the Mountain Leaderboard, unlock Animated Series lore, and claim a working <code>QUEST-...</code> reward code usable in Interactive Atlas!
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-center p-2 text-center">
              <div className="flex items-end -space-x-1">
                <TrioTaraSvg variant="bust" className="h-14 w-auto" />
                <TrioChachaSvg variant="bust" className="h-16 w-auto" />
                <TrioPahadiHostSvg variant="bust" className="h-16 w-auto" />
              </div>
              <span className="font-mono-tag mt-2 text-xs text-[#E2B459]">
                Your Score: {totalScore} / 1000
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Cols: Interactive Quest Game Launchpad */}
          <div className="space-y-6 lg:col-span-7">
            <FrameBrassCorners className="rounded-[8px] border border-hairline bg-parchment p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
                <span className="font-mono-tag text-xs text-brass-deep">
                  {activeChallenge.stage}
                </span>
                <span className="font-mono-tag text-xs text-forest-secondary">
                  Check {currentIdx + 1} of {QUEST_CHALLENGES.length}
                </span>
              </div>

              <h2 className="font-display mt-4 text-2xl leading-snug text-forest sm:text-3xl">
                {activeChallenge.prompt}
              </h2>

              <div className="mt-5 space-y-2.5">
                {activeChallenge.options.map((option, idx) => {
                  const isPicked = selectedOption === idx
                  const isCorrect = idx === activeChallenge.correctIndex
                  const showState = selectedOption !== null
                  let style = 'border-hairline bg-parchment hover:border-brass text-forest'
                  if (showState && isCorrect) {
                    style = 'border-forest bg-forest text-parchment'
                  } else if (showState && isPicked && !isCorrect) {
                    style = 'border-error bg-error text-parchment'
                  }
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={selectedOption !== null}
                      onClick={() => handleSelectAnswer(idx)}
                      className={`min-h-12 w-full cursor-pointer rounded-[8px] border px-4 py-3 text-left text-sm font-medium transition-colors duration-150 disabled:cursor-default ${style}`}
                    >
                      {option}
                    </button>
                  )
                })}
              </div>

              {selectedOption !== null && (
                <div className="mt-4 rounded-[8px] border border-brass/70 bg-parchment-deep/65 p-4 text-xs leading-relaxed text-forest">
                  <strong>Mountain Field Rule: </strong>
                  {activeChallenge.explanation}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentIdx(0)
                    setSelectedOption(null)
                    setAnsweredCorrectly({})
                    setGeneratedCode('')
                  }}
                  className="min-h-11 cursor-pointer rounded-full border border-hairline px-4 py-2 text-xs font-medium text-forest-secondary hover:border-brass"
                >
                  Restart Run
                </button>

                {currentIdx < QUEST_CHALLENGES.length - 1 ? (
                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={handleNextChallenge}
                    className="min-h-11 cursor-pointer rounded-full bg-forest px-5 py-2 text-xs font-semibold text-parchment disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Next Checkpost →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleGenerateReward}
                    className="min-h-11 cursor-pointer rounded-full bg-brass px-5 py-2 text-xs font-semibold text-forest hover:opacity-92"
                  >
                    Generate My QUEST-... Code ✨
                  </button>
                )}
              </div>
            </FrameBrassCorners>

            {/* Reward Code Redemption Box */}
            <div className="rounded-[8px] border border-brass bg-parchment-deep/55 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono-tag text-xs text-brass-deep">
                    REWARD CODE GENERATOR &amp; REDEMPTION
                  </span>
                  <h3 className="font-display mt-1 text-2xl text-forest">
                    {generatedCode
                      ? `Unlocked: ${generatedCode}`
                      : completedCount >= 4
                        ? 'Tap "Generate My QUEST-... Code" above!'
                        : 'Finish all 4 checks (or test QUEST-SIKKIM500)'}
                  </h3>
                </div>
                {generatedCode && (
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="min-h-11 cursor-pointer rounded-full bg-forest px-4 py-2 text-xs font-semibold text-parchment"
                  >
                    Copy {generatedCode}
                  </button>
                )}
              </div>

              <p className="mt-2 text-xs leading-relaxed text-forest-secondary">
                Every valid <code>QUEST-...</code> code unlocks an indicative trip perk inside the Interactive Atlas Live Budget HUD.
              </p>
              <Link
                to="/atlas"
                className="mt-3 inline-flex min-h-11 items-center rounded-full border border-forest bg-parchment px-4 py-2 text-xs font-semibold text-forest hover:bg-parchment-deep"
              >
                Redeem Code in Interactive Atlas →
              </Link>
            </div>
          </div>

          {/* Right 5 Cols: Live Leaderboard + Animated Series Lore Locker */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[8px] border border-hairline bg-parchment p-5">
              <div className="flex items-center justify-between border-b border-hairline pb-3">
                <h2 className="font-display text-2xl text-forest">Live Mountain Leaderboard</h2>
                <span className="font-mono-tag text-xs text-brass-deep">SEASON BOARD</span>
              </div>
              <ul className="mt-3 divide-y divide-hairline">
                {QUEST_LEADERBOARD.map((row) => (
                  <li key={row.rank} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-tag flex size-7 items-center justify-center rounded-full bg-parchment-deep font-semibold text-forest">
                        #{row.rank}
                      </span>
                      <div>
                        <p className="font-semibold text-forest">{row.handle}</p>
                        <p className="text-xs text-forest-secondary">{row.corridor}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono-tag block font-semibold text-forest">{row.score} pts</span>
                      <span className="font-mono-tag text-xs text-brass-deep">{row.badge}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[8px] border border-hairline bg-parchment p-5">
              <h2 className="font-display text-2xl text-forest">Animated Series Lore Locker</h2>
              <div className="mt-3 divide-y divide-hairline">
                {QUEST_LORE_LOCKER.map((lore) => {
                  const unlocked = totalScore >= lore.unlockedByMinScore
                  return (
                    <div
                      key={lore.id}
                      className={`py-3 text-xs ${unlocked ? 'opacity-100' : 'opacity-70'}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tag text-xs text-brass-deep">{lore.episode}</span>
                        <span className="font-mono-tag text-xs text-forest">
                          {unlocked ? 'UNLOCKED' : `Requires ${lore.unlockedByMinScore} pts`}
                        </span>
                      </div>
                      <p className="mt-1 font-semibold text-forest">{lore.title}</p>
                      <p className="mt-1 leading-relaxed text-forest-secondary">
                        {unlocked ? lore.summary : 'Complete more mountain checks above to reveal this chapter.'}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="text-center text-xs font-medium text-forest-secondary">
              Quest Interactive Engine · {BRAND.copyright}
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
