export type StayTierId = 'economy' | 'standard' | 'luxury'

export type CabCategoryId =
  | '3-4-seater'
  | '6-7-seater'
  | 'non-luxury-workhorse'
  | 'ultra-luxury-bus'

export interface StayTierOption {
  id: StayTierId
  label: string
  shortNote: string
  perNightPerPax: number
}

export interface CabCategoryOption {
  id: CabCategoryId
  label: string
  models: string
  badge: string
  terrainNote: string
  dailyBaseContribution: number
  onDemand?: boolean
}

export const STAY_TIERS: readonly StayTierOption[] = [
  {
    id: 'economy',
    label: 'Economy',
    shortNote: 'Warm local homestays & cosy mountain lodges',
    perNightPerPax: 1850,
  },
  {
    id: 'standard',
    label: 'Standard',
    shortNote: 'Verified boutique valley stays & mountain hotels',
    perNightPerPax: 3100,
  },
  {
    id: 'luxury',
    label: 'Luxury',
    shortNote: 'Tea-estate bungalows & heritage hillside retreats',
    perNightPerPax: 5900,
  },
] as const

export const CAB_CATEGORIES: readonly CabCategoryOption[] = [
  {
    id: '3-4-seater',
    label: '3–4 Seater',
    models: 'Swift Dzire · Swift · WagonR & SK equivalents',
    badge: 'Couples & Small Families',
    terrainNote: 'Ideal for Darjeeling, Kalimpong, Mirik, and Siliguri–Gangtok highway legs.',
    dailyBaseContribution: 1150,
  },
  {
    id: '6-7-seater',
    label: '6–7 Seater SUV',
    models: 'Innova · Innova Crysta · Xylo · Scorpio N',
    badge: 'Family Comfort',
    terrainNote: 'Spacious mountain legroom across Darjeeling, West Sikkim, and East Sikkim.',
    dailyBaseContribution: 1650,
  },
  {
    id: 'non-luxury-workhorse',
    label: 'Non-Luxury Hill SUV',
    models: 'Sumo · Bolero & High-Pass Terrain SUVs',
    badge: 'North Sikkim & Zuluk',
    terrainNote: 'Built for rugged snow climbs above Chungthang, Gurudongmar, and Silk Route bends.',
    dailyBaseContribution: 1350,
  },
  {
    id: 'ultra-luxury-bus',
    label: 'Tempo & Urbania',
    models: 'Tempo Traveller (13 / 17 / 23 Seater) · Force Urbania',
    badge: 'On-Demand Group Charter',
    terrainNote: 'Arranged on demand for groups across Darjeeling, Dooars, Bhutan gates, and NE highways.',
    dailyBaseContribution: 2250,
    onDemand: true,
  },
] as const

export function computeIndicativeEstimate(
  durationDays: number,
  stayTier: StayTierId,
  cabId: CabCategoryId
): { minRupees: number; maxRupees: number; formattedRange: string } {
  const tier = STAY_TIERS.find((t) => t.id === stayTier) ?? STAY_TIERS[1]
  const cab = CAB_CATEGORIES.find((c) => c.id === cabId) ?? CAB_CATEGORIES[1]
  const nights = Math.max(durationDays - 1, 2)
  const rawBase = nights * tier.perNightPerPax + durationDays * cab.dailyBaseContribution
  const minRupees = Math.round((rawBase * 0.92) / 500) * 500
  const maxRupees = Math.round((rawBase * 1.12) / 500) * 500
  const fmt = (val: number) => `₹${val.toLocaleString('en-IN')}`
  return {
    minRupees,
    maxRupees,
    formattedRange: `Est. ${fmt(minRupees)} – ${fmt(maxRupees)} / pax`,
  }
}
