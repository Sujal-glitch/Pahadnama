export interface QuestChallenge {
  id: string
  stage: string
  prompt: string
  options: readonly string[]
  correctIndex: number
  explanation: string
  points: number
}

export interface QuestLeaderboardEntry {
  rank: number
  handle: string
  corridor: string
  score: number
  badge: string
}

export interface LoreEntry {
  id: string
  episode: string
  title: string
  speaker: string
  summary: string
  unlockedByMinScore: number
}

export const QUEST_STORAGE_KEY = 'pahadnama_quest_codes_v1'

export const QUEST_CHALLENGES: readonly QuestChallenge[] = [
  {
    id: 'q-aadhaar',
    stage: 'Stage 01 · Checkpost Gate',
    prompt: 'Your friend brings only an Aadhaar card to Gangtok for Gurudongmar Lake permits. What happens?',
    options: [
      'Aadhaar is accepted with a photocopy',
      'Denied — Sikkim PAP requires Voter ID, Passport, or Driving Licence',
      'Allowed only on Mondays',
    ],
    correctIndex: 1,
    explanation: 'Aadhaar is never accepted for Sikkim PAP/RAP or Bhutan entry. Always carry Voter ID, Passport, or DL.',
    points: 250,
  },
  {
    id: 'q-chungthang',
    stage: 'Stage 02 · North Sikkim Fork',
    prompt: 'Can your cab take a direct mountain road from Lachen (Gurudongmar) straight across to Lachung (Yumthang)?',
    options: [
      'Yes, a 20-minute upper ridge shortcut connects them',
      'No — every route branches separately at Chungthang',
      'Only bikes can cross between them',
    ],
    correctIndex: 1,
    explanation: 'Lachen and Lachung sit on two separate valleys splitting at Chungthang with no lateral road between them.',
    points: 250,
  },
  {
    id: 'q-bhutan',
    stage: 'Stage 03 · Phuentsholing Gate',
    prompt: 'Tara brings her Driving Licence and Aadhaar card to cross into Bhutan, while Chacha claims "any ID works." Who gets stopped at immigration?',
    options: [
      'Both pass right through with Aadhaar',
      'Tara is stopped — Bhutan requires Original Passport (6m+ valid) or Original Voter ID',
      'Only groups above 6 people need passports',
    ],
    correctIndex: 1,
    explanation: 'Bhutan immigration accepts ONLY Original Passport (6+ months validity) or Original Voter ID for Indian nationals—never Aadhaar, PAN, or Driving Licence.',
    points: 250,
  },
  {
    id: 'q-northeast-arunachal-meghalaya',
    stage: 'Stage 04 · Meghalaya & Arunachal Check',
    prompt: 'You want crystal-clear emerald water at Dawki (Meghalaya) and an Arunachal trip to Tawang via Sela Pass. What is true?',
    options: [
      'Dawki stays crystal clear in July and Arunachal needs no permit',
      'Dawki is clearest Oct–Feb, and Indian travellers need an Arunachal ILP before Bhalukpong',
      'Sela Pass is only open to sedans in winter',
    ],
    correctIndex: 1,
    explanation: 'Dawki water shines clearest Oct–Feb (monsoon turns it silt-heavy), and Arunachal Pradesh requires an advance Inner Line Permit (ILP) prior to Bhalukpong entry.',
    points: 250,
  },
] as const

export const QUEST_LEADERBOARD: readonly QuestLeaderboardEntry[] = [
  { rank: 1, handle: 'Ananya.S', corridor: 'North Sikkim Snow Passes', score: 1000, badge: 'Northeast Navigator' },
  { rank: 2, handle: 'Rohan_K', corridor: 'Meghalaya & Dawki', score: 1000, badge: 'Checkpost Cleared' },
  { rank: 3, handle: 'MeeraBanerjee', corridor: 'Bhutan Overland', score: 750, badge: 'Permit Pro' },
  { rank: 4, handle: 'Vikram_D', corridor: 'Arunachal & Sela Pass', score: 750, badge: 'Frontier Explorer' },
  { rank: 5, handle: 'KabirN', corridor: 'Darjeeling Tea Loop', score: 500, badge: 'Valley Explorer' },
] as const

export const QUEST_LORE_LOCKER: readonly LoreEntry[] = [
  {
    id: 'lore-ep1',
    episode: 'Episode 01 · Teesta & Border Dawn',
    title: 'Why Two Keys Meet at Rangpo & Jaigaon',
    speaker: 'Pahadi Host',
    summary:
      'Discover how our WB, SK, and Bhutan drivers coordinate dawn border handoffs with zero roadside baggage drama.',
    unlockedByMinScore: 0,
  },
  {
    id: 'lore-ep2',
    episode: 'Episode 02 · The Chungthang & Dawki Myth-Buster',
    title: 'Chacha vs. The Phantom Shortcut',
    speaker: 'Chacha & Tara',
    summary:
      'Chacha boasts about a secret shortcut between Lachen and Lachung—until Tara & our Pahadi Host expose the real map.',
    unlockedByMinScore: 500,
  },
  {
    id: 'lore-ep3',
    episode: 'Episode 03 · Secret Crest Dispatch',
    title: 'The Hidden Northeast Pahadnama Key',
    speaker: 'Tara & Pahadi Host',
    summary:
      'Complete all 4 Northeast & Bhutan checks to unlock your personal QUEST-... code redeemable inside Interactive Atlas!',
    unlockedByMinScore: 750,
  },
] as const

export interface QuestPromoValidation {
  valid: boolean
  code: string
  creditRupees: number
  label: string
}

const KNOWN_SEED_CODES: Record<string, { creditRupees: number; label: string }> = {
  'QUEST-SIKKIM500': { creditRupees: 500, label: 'Sikkim Explorer Perk (₹500 indicative credit)' },
  'QUEST-RANGPO1000': { creditRupees: 1000, label: 'Rangpo Master Navigator (₹1,000 indicative credit)' },
  'QUEST-PAHAD750': { creditRupees: 750, label: 'Pahadnama Trail Perk (₹750 indicative credit)' },
}

export function saveGeneratedQuestCode(code: string, creditRupees: number): void {
  if (typeof window === 'undefined') return
  try {
    const raw = window.localStorage.getItem(QUEST_STORAGE_KEY)
    const parsed: Record<string, number> = raw ? JSON.parse(raw) : {}
    parsed[code.toUpperCase()] = creditRupees
    window.localStorage.setItem(QUEST_STORAGE_KEY, JSON.stringify(parsed))
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

export function validateQuestCode(rawCode: string): QuestPromoValidation {
  const code = rawCode.trim().toUpperCase()
  if (!code) {
    return { valid: false, code: '', creditRupees: 0, label: 'Enter a QUEST-... code from /quest.' }
  }

  const preset = KNOWN_SEED_CODES[code]
  if (preset) {
    return { valid: true, code, creditRupees: preset.creditRupees, label: preset.label }
  }

  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(QUEST_STORAGE_KEY)
      const parsed: Record<string, number> = raw ? JSON.parse(raw) : {}
      if (parsed[code]) {
        return {
          valid: true,
          code,
          creditRupees: parsed[code],
          label: `Earned Quest Reward (${code} · ₹${parsed[code]} indicative credit)`,
        }
      }
    } catch {
      // Ignore parse failures
    }
  }

  if (/^QUEST-[A-Z0-9]{4,12}$/.test(code)) {
    return {
      valid: true,
      code,
      creditRupees: 500,
      label: `Verified Quest Code (${code} · ₹500 indicative credit)`,
    }
  }

  return {
    valid: false,
    code,
    creditRupees: 0,
    label: 'Code not recognized. Play 4 quick checks in /quest to generate a QUEST-... reward!',
  }
}
