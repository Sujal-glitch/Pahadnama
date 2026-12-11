export type FunCategoryId =
  | 'snow-high-passes'
  | 'monasteries-calm'
  | 'rivers-bridges-caves'
  | 'tea-hairpin-rides'

export type StoryFilterId = 'all' | FunCategoryId

export interface MountainMood {
  id: FunCategoryId
  label: string
  insiderSecret: string
}

export const MOUNTAIN_MOODS: readonly MountainMood[] = [
  {
    id: 'snow-high-passes',
    label: 'Snow & High Passes',
    insiderSecret:
      'Early pre-dawn departures and steady Gangtok acclimatization give families clear mornings above 15,000 ft.',
  },
  {
    id: 'monasteries-calm',
    label: 'Monasteries & Calm',
    insiderSecret:
      'We verify Voter IDs, Passports, ILPs, and Bhutan SDF paperwork beforehand so checkposts stay smooth.',
  },
  {
    id: 'rivers-bridges-caves',
    label: 'Rivers, Bridges & Caves',
    insiderSecret:
      'Overnight valley homestays in Nongriat and unhurried mornings in Dawki or Punakha avoid day-trip rush.',
  },
  {
    id: 'tea-hairpin-rides',
    label: 'Tea Hills & Hairpin Rides',
    insiderSecret:
      'Clean WB hill transfers and Manebhanjan 4x4 coordination keep tea estates and Silk Route loops comfortable.',
  },
] as const

export interface TrailGuide {
  id: string
  region: 'Sikkim' | 'Darjeeling' | 'Meghalaya' | 'Arunachal' | 'Bhutan' | 'Nepal'
  variantLabel: string
  title: string
  altitude: string
  moodId: FunCategoryId
  image: string
  imageAlt: string
  summary: string
  serviceLine: string
  routeLegs: string
  permitNote: string
  howWeServe: string
}

export const TRAIL_GUIDES: readonly TrailGuide[] = [
  {
    id: 'sikkim-gurudongmar',
    region: 'Sikkim',
    variantLabel: 'High Altitude',
    title: 'North Sikkim High Passes: Lachen & Lachung',
    altitude: '17,100–17,800 ft',
    moodId: 'snow-high-passes',
    image: '/images/regions/region-sikkim.webp',
    imageAlt: 'Frozen alpine lake and snow-dusted peaks in North Sikkim under clear dawn light',
    summary:
      'Split cleanly at Chungthang so guests experience both Gurudongmar Lake and Yumthang Valley without phantom road shortcuts.',
    serviceLine: 'Gangtok acclimatization + separate Lachen/Lachung SK hill SUVs',
    routeLegs: 'IXB / NJP → Rangpo → Gangtok → Mangan → Chungthang → Lachen & Lachung',
    permitNote: 'Voter ID, Passport, or Driving Licence only (Aadhaar not accepted for Sikkim PAP).',
    howWeServe:
      'Dedicated SK hill fleet coordinated at Rangpo, steady altitude pacing in Gangtok, and verified Chungthang vehicle planning.',
  },
  {
    id: 'sikkim-zuluk',
    region: 'Sikkim',
    variantLabel: 'Offbeat Ridge',
    title: 'Old Silk Route & Zuluk Loops',
    altitude: 'East Sikkim',
    moodId: 'tea-hairpin-rides',
    image: '/images/gateway-sikkim.webp',
    imageAlt: 'High mountain switchbacks with prayer flags catching morning sun in Sikkim',
    summary:
      'Unhurried forest stops through Kalimpong and Sillery before climbing the winding Zuluk switchbacks.',
    serviceLine: 'Rongli border permit filing + local hearth homestays',
    routeLegs: 'Siliguri / NJP → Kalimpong → Rongli → Zuluk → Gnathang → Gangtok',
    permitNote: 'Carry original Voter ID / Passport / DL + passport photos for Rongli checkpost.',
    howWeServe:
      'Smooth WB-to-SK ground coordination and kitchen-warm local homestays away from busy city traffic.',
  },
  {
    id: 'darjeeling-sandakphu',
    region: 'Darjeeling',
    variantLabel: 'Singalila Ridge',
    title: 'Sandakphu Land Rover & Tea Estates',
    altitude: 'WB Hills',
    moodId: 'snow-high-passes',
    image: '/images/regions/region-darjeeling.webp',
    imageAlt: 'Classic olive Land Rover on a misty Darjeeling ridge facing Kanchenjunga peaks',
    summary:
      'Pair heritage Darjeeling tea slopes with vintage Manebhanjan 4x4 climbs along the Singalila ridge.',
    serviceLine: 'WB hill transfer + trusted Manebhanjan 4x4 coordination',
    routeLegs: 'IXB / NJP → Mirik → Manebhanjan → Sandakphu → Darjeeling',
    permitNote: 'Original Government Photo ID required at Singalila checkpost.',
    howWeServe:
      'Direct Siliguri–Darjeeling WB fleet paired with verified local ridge drivers who know every fog bend.',
  },
  {
    id: 'bhutan-taktsang',
    region: 'Bhutan',
    variantLabel: 'Overland Kingdom',
    title: 'Phuentsholing to Paro Taktsang',
    altitude: 'Western Bhutan',
    moodId: 'monasteries-calm',
    image: '/images/regions/region-bhutan.webp',
    imageAlt: 'Whitewashed Bhutanese cliffside monastery framed by pine forests and valley mist',
    summary:
      'Cross seamlessly from Jaigaon into Bhutanese pine valleys with pre-checked border documentation.',
    serviceLine: 'Jaigaon–Phuentsholing escort + Thimphu, Punakha & Paro circuit',
    routeLegs: 'IXB / NJP → Jaigaon / Phuentsholing → Thimphu → Punakha → Paro',
    permitNote: 'Original Passport (6m+ valid) or Voter ID only · SDF ₹1,200/night (ages 6–12 ₹600; <6 free).',
    howWeServe:
      'Pre-departure passport/Voter ID verification and calm border handoffs so guests climb into the hills smoothly.',
  },
  {
    id: 'meghalaya-nongriat',
    region: 'Meghalaya',
    variantLabel: 'Living Valleys',
    title: 'Shillong, Sohra, Nongriat & Dawki',
    altitude: 'Khasi & Jaintia',
    moodId: 'rivers-bridges-caves',
    image: '/images/regions/region-meghalaya.webp',
    imageAlt: 'Living root bridge spanning a clear emerald forest river in Meghalaya mist',
    summary:
      'Explore Sohra plateau caves, stay overnight beside Nongriat’s root bridges, and glide across Dawki early.',
    serviceLine: 'Guwahati (GAU) pickup + overnight valley pacing',
    routeLegs: 'GAU → Shillong (~100 km) → Sohra (~55 km) → Nongriat → Dawki',
    permitNote: 'Standard Government Photo ID for Indian guests.',
    howWeServe:
      'Logical highway pacing from Guwahati with local Khasi drivers and unhurried morning river timing.',
  },
  {
    id: 'arunachal-tawang',
    region: 'Arunachal',
    variantLabel: 'High Frontier',
    title: 'Dirang Valley, Sela Pass & Tawang',
    altitude: 'Eastern Frontier',
    moodId: 'monasteries-calm',
    image: '/images/regions/region-arunachal.webp',
    imageAlt: 'Tawang monastery courtyard overlooking snow-dusted Arunachal mountain ridges',
    summary:
      'Build gentle altitude rhythm in Dirang valley before crossing high mountain lakes into Tawang.',
    serviceLine: 'Advance Arunachal ILP filing + Dirang valley stopovers',
    routeLegs: 'GAU → Bhalukpong Gate → Dirang → Sela Pass → Tawang',
    permitNote: 'Mandatory Arunachal Inner Line Permit (ILP) filed prior to arrival.',
    howWeServe:
      'Pre-cleared ILP paperwork and mountain-tested SUVs paced carefully through Dirang.',
  },
  {
    id: 'nepal-pokhara',
    region: 'Nepal',
    variantLabel: 'Cross-Border',
    title: 'Mirik Hills to Kathmandu & Pokhara',
    altitude: 'Eastern Border',
    moodId: 'tea-hairpin-rides',
    image: '/images/regions/region-nepal.webp',
    imageAlt: 'Traditional wooden rowboats on Phewa Lake in Pokhara reflecting Machapuchare peak',
    summary:
      'Bridge Darjeeling tea country with Kathmandu heritage and calm mornings beside Phewa Lake.',
    serviceLine: 'Panitanki–Kakarbhitta border relay + lakeside stays',
    routeLegs: 'Siliguri → Mirik → Panitanki / Kakarbhitta → Kathmandu → Pokhara',
    permitNote: 'Indian travellers carry valid Passport or original Voter ID at Panitanki–Kakarbhitta.',
    howWeServe:
      'Single local desk coordinating both WB pickup and cross-border Nepal transfers.',
  },
] as const
