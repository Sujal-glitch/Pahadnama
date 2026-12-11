import type { CabCategoryId, StayTierId } from './fleetAndStays'
import { CAB_CATEGORIES, STAY_TIERS } from './fleetAndStays'

export type TravellerPersonaId = 'couple' | 'family-kids' | 'parents' | 'group'

export interface TravellerPersona {
  id: TravellerPersonaId
  label: string
  shortTag: string
  idealCabId: CabCategoryId
  pacingRule: string
  coachHookNote: string
}

export interface OvernightHubStays {
  town: string
  sampleStays: readonly string[]
}

export interface OptionalExtraItem {
  label: string
  note: string
}

export interface CorridorGroundProfile {
  id: string
  seasonPulse: string
  recommendedMealPlan: 'CP' | 'MAP'
  mealPlanTitle: string
  mealPlanReason: string
  overnightHubs: readonly OvernightHubStays[]
  optionalExtras: readonly OptionalExtraItem[]
}

/**
 * Derived from 303 verified bookings (84 Couples, 121 Small Families incl. 48 w/ kids, 73 Groups 6–30+).
 * Zero guest PII and zero private ledger rates.
 */
export const TRAVELLER_PERSONAS: readonly TravellerPersona[] = [
  {
    id: 'couple',
    label: 'Couple',
    shortTag: 'Private · Flexible Stops',
    idealCabId: '3-4-seater',
    pacingRule: 'Scenic cafe & sunrise pauses with boutique valley rooms.',
    coachHookNote: 'Matched for 2 adults with private cab flexibility & optional celebration setup.',
  },
  {
    id: 'family-kids',
    label: 'Family w/ Kids',
    shortTag: 'Extra Boot · Gentle Pace',
    idealCabId: '6-7-seater',
    pacingRule: 'Extra cabin & luggage room with 10 AM departures and warm meals.',
    coachHookNote: 'Sized for luggage, strollers & snack halts without cramped mountain seating.',
  },
  {
    id: 'parents',
    label: 'Parents',
    shortTag: 'Senior-Safe · Low Strain',
    idealCabId: '6-7-seater',
    pacingRule: 'Smooth Innova/Crysta suspension, lower-step stays & calm acclimatization.',
    coachHookNote: 'Prioritizes minimal climb strain, warm dinner stays & ground-floor options.',
  },
  {
    id: 'group',
    label: 'Group 6+',
    shortTag: 'Multi-SUV / Coach',
    idealCabId: 'ultra-luxury-bus',
    pacingRule: 'Convoy-synced SUVs or Tempo Traveller / Urbania / Bhutan Coaster.',
    coachHookNote: 'Coordinated multi-vehicle dispatch or single group coach per route permit rule.',
  },
] as const

export const SAMPLE_STAYS_DISCLAIMER =
  'Sample Route Stays (or similar verified tier) — final property locked by travel date & room availability.'

export const CORRIDOR_GROUND_PROFILES: Record<string, CorridorGroundProfile> = {
  'pkg-sikkim-north': {
    id: 'pkg-sikkim-north',
    seasonPulse: 'Mar–Apr Rhododendrons · Oct–Dec Snow',
    recommendedMealPlan: 'MAP',
    mealPlanTitle: 'MAP (Breakfast + Dinner)',
    mealPlanReason:
      'High valleys like Lachen & Lachung turn freezing after 5 PM, so hot dinner inside your stay is standard.',
    overnightHubs: [
      { town: 'Gangtok', sampleStays: ['Hotel Innori', 'Grand Silk Route', 'Aviana Gangtok', 'Ghasso Residency'] },
      { town: 'Lachung / Lachen', sampleStays: ['Bliss Inn', 'Apple Valley Cottages', 'Rufina Blue Pine', 'Yashree Lachen'] },
    ],
    optionalExtras: [
      { label: 'Zero Point Extension', note: 'Weather-dependent high-snow supplement above Yumthang' },
      { label: 'Nathula Pass Permit Cab', note: 'Closed Mondays; requires advance army clearance' },
      { label: 'Tsomgo Ropeway', note: 'Optional cable car ticket at Changu Lake' },
    ],
  },
  'pkg-darjeeling-gangtok-classic': {
    id: 'pkg-darjeeling-gangtok-classic',
    seasonPulse: 'Oct–Nov Peak · 50+ Trips',
    recommendedMealPlan: 'CP',
    mealPlanTitle: 'CP (Room + Breakfast)',
    mealPlanReason:
      '18 of 26 Darjeeling town stays run CP so families enjoy Mall Road cafés & local Tibetan kitchens.',
    overnightHubs: [
      { town: 'Darjeeling', sampleStays: ['Hotel Amaira', 'Aurora The Mall', 'Aristocrat', 'Divine Himalayan Resort'] },
      { town: 'Gangtok', sampleStays: ['Hotel Innori', 'Grand Silk Route', 'Aviana Gangtok', 'Ghasso Residency'] },
    ],
    optionalExtras: [
      { label: 'Nathula Pass Permit Cab', note: 'Optional Indo–China border extension from Tsomgo' },
      { label: 'Darjeeling Toy Train', note: 'DHR Joy Ride tickets queued as optional add-on' },
      { label: 'Tsomgo Ropeway', note: 'Optional cable car ride above Tsomgo ridge' },
    ],
  },
  'pkg-sikkim-silk': {
    id: 'pkg-sikkim-silk',
    seasonPulse: 'Oct–Dec Clear Loops · Mar–May',
    recommendedMealPlan: 'MAP',
    mealPlanTitle: 'MAP (Breakfast + Dinner)',
    mealPlanReason:
      'East Sikkim mountain hamlets have zero late restaurants—home-cooked hot dinners are included.',
    overnightHubs: [
      { town: 'Zuluk / Padamchen', sampleStays: ['Zuluk Village Homestay', 'Dil Maya Homestay'] },
      { town: 'Gangtok', sampleStays: ['Hotel Innori', 'Ghasso Residency', 'Aviana Gangtok'] },
    ],
    optionalExtras: [
      { label: 'Rongli PAP Clearance', note: 'Pre-filed East Sikkim inner-line documentation' },
      { label: 'Nathula / Kupup Detour', note: 'Weather-cleared ridge extension' },
    ],
  },
  'pkg-darjeeling-sandakphu': {
    id: 'pkg-darjeeling-sandakphu',
    seasonPulse: 'Oct–Dec Clear Crest · Mar–Apr Blooms',
    recommendedMealPlan: 'MAP',
    mealPlanTitle: 'MAP (Breakfast + Dinner)',
    mealPlanReason:
      'Singalila ridge teahouses operate on fixed mountain meal plans with warm evening dining.',
    overnightHubs: [
      { town: 'Darjeeling / Hills', sampleStays: ['Hotel Amaira', 'Aurora The Mall', 'Aristocrat', 'Divine Himalayan Resort'] },
    ],
    optionalExtras: [
      { label: 'Manebhanjan 4x4 Land Rover', note: 'Mandatory vintage 4x4 syndicate vehicle along ridge' },
      { label: 'Singalila Gate Camera Fee', note: 'Forest checkpost entry itemized upfront' },
    ],
  },
  'pkg-sikkim-west-pelling': {
    id: 'pkg-sikkim-west-pelling',
    seasonPulse: 'Sep–May Clear Kanchenjunga',
    recommendedMealPlan: 'MAP',
    mealPlanTitle: 'MAP (Breakfast + Dinner)',
    mealPlanReason:
      'West Sikkim hill resorts sit along quiet ridges where breakfast + hot dinner keeps family evenings effortless.',
    overnightHubs: [
      { town: 'Pelling', sampleStays: ['Divsai Retreat', 'Hotel Sonamchen', 'Magpie Chestnut Resort'] },
      { town: 'Kalimpong', sampleStays: ['Hotel Asiana'] },
    ],
    optionalExtras: [
      { label: 'Pelling Skywalk Entry', note: 'Glass skywalk & Chenrezig statue access' },
      { label: 'Candlelight / Celebration Setup', note: 'Optional honeymoon or anniversary room decor' },
    ],
  },
  'pkg-darjeeling-kalimpong-offbeat': {
    id: 'pkg-darjeeling-kalimpong-offbeat',
    seasonPulse: 'Year-Round Pine Escape',
    recommendedMealPlan: 'MAP',
    mealPlanTitle: 'MAP (Breakfast + Dinner)',
    mealPlanReason:
      'Forest hamlets in Takdah & Tinchuley pair peaceful tea walks with warm homestay dinners.',
    overnightHubs: [
      { town: 'Darjeeling / Offbeat', sampleStays: ['Takdah Segen Homestay', 'Hotel Amaira', 'Divine Himalayan Resort'] },
    ],
    optionalExtras: [
      { label: 'Toy Train Joy Ride', note: 'Optional Ghoom–Darjeeling heritage steam/diesel ride' },
      { label: 'Candlelight / Celebration Setup', note: 'Optional pine-view dinner table setup' },
    ],
  },
  'pkg-meghalaya-living': {
    id: 'pkg-meghalaya-living',
    seasonPulse: 'Oct–Feb Emerald Water',
    recommendedMealPlan: 'CP',
    mealPlanTitle: 'CP (Room + Breakfast)',
    mealPlanReason:
      '204 of 228 Meghalaya stays run CP so guests explore Shillong’s Police Bazar cafés & Khasi kitchens freely.',
    overnightHubs: [
      { town: 'Guwahati / Shillong', sampleStays: ['Hotel Priority', 'Jaysha', 'Breeze Vale', 'Travellers Inn', 'La Kupar Inn'] },
      { town: 'Cherrapunji / Dawki', sampleStays: ['Breezy Gorge', 'Four Seasons Eco Resort', 'Vestawood Orchid Resort', 'Betelnut Resort'] },
    ],
    optionalExtras: [
      { label: 'Dawki Boat Syndicate Ticket', note: 'Clear Umngot river transparent/row boat slot' },
      { label: 'Nongriat Guide & Porter', note: 'Optional local village guide for double-decker steps' },
    ],
  },
  'pkg-meghalaya-kaziranga': {
    id: 'pkg-meghalaya-kaziranga',
    seasonPulse: 'Nov–Apr Rhino Safari',
    recommendedMealPlan: 'CP',
    mealPlanTitle: 'CP (Meghalaya) · MAP (Kaziranga)',
    mealPlanReason:
      'CP in Shillong lets you café-hop; Kaziranga jungle resorts pair early safari mornings with warm dinners.',
    overnightHubs: [
      { town: 'Kaziranga', sampleStays: ['Dhanshree Resort', 'Kaziranga Inn', 'D Courtyard Resort'] },
      { town: 'Guwahati / Shillong', sampleStays: ['Hotel Priority', 'Jaysha', 'Breeze Vale', 'Travellers Inn', 'La Kupar Inn'] },
      { town: 'Cherrapunji / Dawki', sampleStays: ['Breezy Gorge', 'Four Seasons Eco Resort', 'Vestawood Orchid Resort', 'Betelnut Resort'] },
    ],
    optionalExtras: [
      { label: 'Kaziranga Jeep & Elephant Safari', note: 'Central/Western range dawn permits (Nov–Apr)' },
      { label: 'Dawki Boat Syndicate Ticket', note: 'Morning emerald river slot' },
    ],
  },
  'pkg-bhutan-valleys': {
    id: 'pkg-bhutan-valleys',
    seasonPulse: 'Oct–Nov Peak · Mar–May Clear',
    recommendedMealPlan: 'MAP',
    mealPlanTitle: 'MAP (Breakfast + Dinner)',
    mealPlanReason:
      '102 of 107 Bhutan stays run MAP so families return from Dochula & Taktsang trails to hot hotel dinners.',
    overnightHubs: [
      { town: 'Phuentsholing / Thimphu', sampleStays: ['Hotel Tsheringma', 'Hotel Druk Noryang', 'Jambayang Resort'] },
      { town: 'Punakha / Paro', sampleStays: ['Kingaling Resort', 'Norwang Villa', 'River Front Resort'] },
    ],
    optionalExtras: [
      { label: 'Bhutan SDF (₹1,200/night)', note: 'Statutory Sustainable Development Fee (ages 6–12 ₹600)' },
      { label: 'Chele La Pass Excursion', note: 'Optional high-pass day drive from Paro' },
      { label: 'Taktsang Trail Pony', note: 'Optional half-way pony at Tiger’s Nest base' },
    ],
  },
  'pkg-arunachal-tawang': {
    id: 'pkg-arunachal-tawang',
    seasonPulse: 'Oct–Nov & Mar–May · Winter Snow',
    recommendedMealPlan: 'CP',
    mealPlanTitle: 'CP (Room + Breakfast)',
    mealPlanReason:
      '51 of 58 Arunachal stays run CP, giving freedom for hot Monpa thukpa & momo stops along Dirang & Tawang.',
    overnightHubs: [
      { town: 'Dirang / Bomdila', sampleStays: ['Hotel Mudita', 'Pemaling Dirang', 'Jamyang Residency'] },
      { town: 'Tawang', sampleStays: ['ND Homestay', 'Bliss 2 Homestay'] },
    ],
    optionalExtras: [
      { label: 'Arunachal ILP & Bum La Union Cab', note: 'Mandatory Inner Line Permit + local Tawang union cab for Bum La & Madhuri Lake' },
      { label: 'Kaziranga / Kamakhya Extension', note: 'Optional Guwahati return add-on' },
    ],
  },
  'pkg-nepal-pokhara': {
    id: 'pkg-nepal-pokhara',
    seasonPulse: 'Oct–Dec & Feb–May',
    recommendedMealPlan: 'CP',
    mealPlanTitle: 'CP (Room + Breakfast)',
    mealPlanReason:
      'Kathmandu Thamel & Pokhara Phewa Lakeside offer abundant dining options right outside your hotel.',
    overnightHubs: [
      { town: 'Pokhara / Kathmandu', sampleStays: ['Lakeside Heritage Partner Stay', 'Thamel Boutique Partner Stay'] },
    ],
    optionalExtras: [
      { label: 'Kathmandu–Pokhara Domestic Flight', note: '25-min mountain flight upgrade instead of highway leg' },
      { label: 'Phewa Lake Boat & Sarangkot Dawn', note: 'Optional lakeside excursion add-ons' },
    ],
  },
}

export function getGroundProfile(pkgId: string): CorridorGroundProfile {
  return CORRIDOR_GROUND_PROFILES[pkgId] ?? CORRIDOR_GROUND_PROFILES['pkg-darjeeling-gangtok-classic']
}

export function buildGroundPrescription(
  personaId: TravellerPersonaId,
  stayTierId: StayTierId,
  cabId: CabCategoryId,
  pkgId?: string
): {
  persona: TravellerPersona
  stayTierLabel: string
  cabLabel: string
  summaryLine: string
  mealFitBadge: string
  coachBrief: string
} {
  const persona = TRAVELLER_PERSONAS.find((p) => p.id === personaId) ?? TRAVELLER_PERSONAS[1]
  const stay = STAY_TIERS.find((s) => s.id === stayTierId) ?? STAY_TIERS[1]
  const cab = CAB_CATEGORIES.find((c) => c.id === cabId) ?? CAB_CATEGORIES[1]
  const profile = pkgId ? getGroundProfile(pkgId) : null

  const mealFitBadge = profile
    ? `${profile.recommendedMealPlan} Recommended`
    : 'Smart CP/MAP Matched'

  return {
    persona,
    stayTierLabel: stay.label,
    cabLabel: cab.label,
    summaryLine: `${persona.label} · ${stay.label} Stay · ${cab.label} · ${mealFitBadge}`,
    mealFitBadge,
    coachBrief: `Travellers: ${persona.label} | Stay: ${stay.label} | Vehicle: ${cab.label}`,
  }
}
