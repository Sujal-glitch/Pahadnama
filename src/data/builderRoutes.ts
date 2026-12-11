export type PackageTypeId = 'friends' | 'family' | 'couple' | 'group'

export interface PackageTypeOption {
  id: PackageTypeId
  label: string
  emotionNote: string
}

export const PACKAGE_TYPES: readonly PackageTypeOption[] = [
  {
    id: 'friends',
    label: 'Friends Trip',
    emotionNote: 'Unrushed sunrise starts, flexible tea stops, and ridge stays.',
  },
  {
    id: 'family',
    label: 'Family Trip',
    emotionNote: 'Steady acclimatization, clean family rooms, and calm driving legs.',
  },
  {
    id: 'couple',
    label: 'Couple',
    emotionNote: 'Quiet valley views, warm hearths, and unhurried private pacing.',
  },
  {
    id: 'group',
    label: 'Group',
    emotionNote: 'Coordinated multi-vehicle or coach dispatch with zero border delays.',
  },
] as const

export type CabClassId = 'small-cab' | 'big-cab' | 'non-luxury' | 'luxury-bus'

export interface CabClassOption {
  id: CabClassId
  title: string
  examples: string
  capacity: string
  maxSeats: number
  terrainNote: string
  bookingNote?: string
}

export type AtlasStayTier = 'economy' | 'standard' | 'luxury'

export const ATLAS_STAY_TIERS: readonly {
  id: AtlasStayTier
  label: string
  note: string
  perNightIndicative: number
}[] = [
  { id: 'economy', label: '1. Economy', note: 'Clean local homestays & lodges', perNightIndicative: 2400 },
  { id: 'standard', label: '2. Standard', note: 'Verified boutique valley hotels', perNightIndicative: 4200 },
  { id: 'luxury', label: '3. Luxury', note: 'Tea-estate bungalows & premier stays', perNightIndicative: 8500 },
] as const

export const DESTINATION_ADDONS = [
  { id: 'nathula', label: 'Nathula Pass Army Permit Slot', indicative: 4500 },
  { id: 'zero-point', label: 'Zero Point (Yumthang Extension)', indicative: 3500 },
  { id: 'sandakphu-4x4', label: 'Manebhanjan 4x4 Land Rover Sync', indicative: 6000 },
  { id: 'hardbound-ebook', label: 'Keepsake Hardbound Pahadnama E-Book', indicative: 0 },
] as const

export const CAB_CLASSES: readonly CabClassOption[] = [
  {
    id: 'small-cab',
    title: 'Small Cabs',
    examples: 'Swift Dzire, Swift, WagonR or similar',
    capacity: '3–4 seater',
    maxSeats: 4,
    terrainNote: 'Ideal for Darjeeling town hills, Gangtok transfers, and couple or small-family valley loops.',
  },
  {
    id: 'big-cab',
    title: 'Big Cabs',
    examples: 'Innova, Innova Crysta, Xylo or similar',
    capacity: '6 seater',
    maxSeats: 6,
    terrainNote: 'Balanced comfort for family luggage and long NH10, Bhutan, Meghalaya, or Arunachal highways.',
  },
  {
    id: 'non-luxury',
    title: 'Non-Luxury Hill SUV',
    examples: 'Sumo / Bolero or similar',
    capacity: '9 seater adjusting',
    maxSeats: 9,
    terrainNote: 'Dependable high-clearance mountain workhorse built for rugged North Sikkim and steep pass grades.',
  },
  {
    id: 'luxury-bus',
    title: 'Luxury Seater Bus',
    examples: 'Tempo Traveller & Force Urbania (extra luxury)',
    capacity: 'Group seater',
    maxSeats: 18,
    terrainNote: 'Suited for larger groups on wide highways; high-altitude union swaps apply where required.',
    bookingNote: 'Limited availability — early booking required, especially for Force Urbania.',
  },
] as const

export type GatewayId = 'ixb' | 'njp' | 'siliguri' | 'gau' | 'jaigaon' | 'panitanki'

export interface GatewayOption {
  id: GatewayId
  label: string
  distanceNote: string
  fleetZone: string
}

export const GATEWAYS: readonly GatewayOption[] = [
  {
    id: 'ixb',
    label: 'Bagdogra (IXB)',
    distanceNote: '~124 km to Gangtok via NH10',
    fleetZone: 'WB Gateway',
  },
  {
    id: 'njp',
    label: 'NJP Rail',
    distanceNote: '~125 km to Gangtok via NH10',
    fleetZone: 'WB Gateway',
  },
  {
    id: 'siliguri',
    label: 'Siliguri Junction',
    distanceNote: '~114 km to Gangtok via NH10',
    fleetZone: 'WB Gateway',
  },
  {
    id: 'gau',
    label: 'Guwahati (GAU)',
    distanceNote: '~100 km to Shillong · Arunachal Gate',
    fleetZone: 'Assam / NE Gateway',
  },
  {
    id: 'jaigaon',
    label: 'Jaigaon / Phuentsholing',
    distanceNote: 'Direct Bhutan overland border gate',
    fleetZone: 'WB–Bhutan Gate',
  },
  {
    id: 'panitanki',
    label: 'Panitanki / Kakarbhitta',
    distanceNote: 'WB–Nepal overland border gate',
    fleetZone: 'WB–Nepal Gate',
  },
] as const

export type StayStyleId = 'homestay' | 'boutique' | 'heritage' | 'desk-pick'

export interface StayStyleOption {
  id: StayStyleId
  label: string
  shortNote: string
}

export const STAY_STYLES: readonly StayStyleOption[] = [
  { id: 'homestay', label: 'Local Homestay', shortNote: 'Family kitchen & warm mountain hearth' },
  { id: 'boutique', label: 'Boutique Comfort', shortNote: 'Clean private rooms with valley views' },
  { id: 'heritage', label: 'Heritage / Luxury', shortNote: 'Tea-estate bungalows & premier retreats' },
  { id: 'desk-pick', label: 'Desk Recommendation', shortNote: 'Best verified match for your dates' },
] as const

export type MapRegionId = 'Sikkim' | 'Darjeeling' | 'Bhutan' | 'Meghalaya' | 'Arunachal' | 'Nepal'

export interface MapStopNode {
  id: string
  name: string
  region: MapRegionId
  x: number
  y: number
  altitude?: string
  permitRule: string
  branchGroup?: 'north-sikkim-lachen' | 'north-sikkim-lachung'
  connectFrom: readonly string[]
}

export const MAP_STOPS: readonly MapStopNode[] = [
  // Darjeeling & WB Foothills
  {
    id: 'darjeeling',
    name: 'Darjeeling & Tea Hills',
    region: 'Darjeeling',
    x: 118,
    y: 252,
    permitRule: 'WB hill fleet zone · Carry valid Govt Photo ID',
    connectFrom: ['gateway-wb', 'kalimpong', 'sandakphu'],
  },
  {
    id: 'sandakphu',
    name: 'Sandakphu (Singalila)',
    region: 'Darjeeling',
    x: 78,
    y: 192,
    permitRule: 'Manebhanjan Land Rover 4x4 coordination · Original Photo ID',
    connectFrom: ['darjeeling'],
  },
  {
    id: 'kalimpong',
    name: 'Kalimpong & Sillery',
    region: 'Darjeeling',
    x: 178,
    y: 244,
    permitRule: 'NH10 Teesta fork · Ideal calm midpoint before Gangtok',
    connectFrom: ['darjeeling', 'gangtok'],
  },
  // Sikkim Spine + Mandatory Chungthang Y-Fork
  {
    id: 'gangtok',
    name: 'Gangtok',
    region: 'Sikkim',
    x: 242,
    y: 212,
    permitRule: 'WB–SK Rangpo/Melli fleet swap · SK cabs for Sikkim sightseeing',
    connectFrom: ['kalimpong', 'zuluk'],
  },
  {
    id: 'zuluk',
    name: 'Zuluk (Old Silk Route)',
    region: 'Sikkim',
    x: 286,
    y: 256,
    permitRule: 'Sikkim PAP at Rongli · Voter ID / Passport / DL only (No Aadhaar)',
    connectFrom: ['gangtok', 'kalimpong'],
  },
  {
    id: 'chungthang',
    name: 'Chungthang Y-Fork',
    region: 'Sikkim',
    x: 242,
    y: 146,
    permitRule: 'Mandatory fork · Lachen & Lachung have no direct lateral road',
    connectFrom: ['gangtok'],
  },
  {
    id: 'lachen-gurudongmar',
    name: 'Lachen & Gurudongmar',
    region: 'Sikkim',
    x: 200,
    y: 72,
    altitude: '17,100–17,800 ft',
    permitRule: 'Sikkim PAP (No Aadhaar) · Closed to foreign/OCI · High-altitude check',
    branchGroup: 'north-sikkim-lachen',
    connectFrom: ['chungthang'],
  },
  {
    id: 'lachung-yumthang',
    name: 'Lachung, Yumthang & Zero Point',
    region: 'Sikkim',
    x: 292,
    y: 78,
    altitude: '11,693–15,300 ft',
    permitRule: 'Sikkim PAP (No Aadhaar) · Separate SK cab branch from Chungthang',
    branchGroup: 'north-sikkim-lachung',
    connectFrom: ['chungthang'],
  },
  // Nepal
  {
    id: 'nepal-pokhara',
    name: 'Kathmandu & Pokhara',
    region: 'Nepal',
    x: 56,
    y: 318,
    permitRule: 'Panitanki–Kakarbhitta gate · Original Passport or Voter ID for Indians',
    connectFrom: ['darjeeling'],
  },
  // Bhutan
  {
    id: 'phuentsholing',
    name: 'Phuentsholing Gate',
    region: 'Bhutan',
    x: 374,
    y: 254,
    permitRule: 'Original Passport (6m+ valid) or Voter ID (No Aadhaar/PAN/DL) · 24h border waiver',
    connectFrom: ['gangtok', 'kalimpong'],
  },
  {
    id: 'bhutan-valleys',
    name: 'Thimphu, Punakha & Paro',
    region: 'Bhutan',
    x: 422,
    y: 158,
    permitRule: 'Indian SDF ₹1,200/night (ages 6–12 ₹600; <6 free) · Escorted border permit',
    connectFrom: ['phuentsholing'],
  },
  // Meghalaya
  {
    id: 'shillong-sohra',
    name: 'Shillong & Sohra',
    region: 'Meghalaya',
    x: 552,
    y: 266,
    permitRule: 'Guwahati → Shillong (~100 km) → Sohra (~55 km) · Standard Govt Photo ID',
    connectFrom: ['phuentsholing'],
  },
  {
    id: 'nongriat-dawki',
    name: 'Nongriat & Dawki',
    region: 'Meghalaya',
    x: 598,
    y: 326,
    permitRule: 'Valley homestay recommended for Living Root Bridges + early Dawki boats',
    connectFrom: ['shillong-sohra'],
  },
  // Arunachal Pradesh
  {
    id: 'dirang-tawang',
    name: 'Dirang, Sela Pass & Tawang',
    region: 'Arunachal',
    x: 682,
    y: 112,
    permitRule: 'Mandatory Arunachal Inner Line Permit (ILP) filed prior to Bhalukpong gate',
    connectFrom: ['shillong-sohra'],
  },
] as const
