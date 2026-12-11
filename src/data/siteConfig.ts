export const BRAND = {
  name: 'Pahadnama Journeys',
  shortName: 'Pahadnama',
  tagline: 'Hosted by Locals. Crafted for the Mountains.',
  copyright: '© 2026 Pahadnama Journeys · Crafted with ❤️ by Setu OS.',
  address: 'G-13 Shiva Complex, Medical More, Kadamtala, Darjeeling-734011',
  email: 'hello@pahadnama.online',
  siliguriDeskLabel: 'Siliguri & Darjeeling Desk',
  sikkimDeskLabel: 'Sikkim & Gangtok Desk',
  primaryPhoneDisplay: '+91 9593753131',
  primaryPhoneTel: 'tel:+919593753131',
  primaryWhatsAppBase: 'https://wa.me/919593753131',
  secondaryPhoneDisplay: '+91 7076393393',
  secondaryPhoneTel: 'tel:+917076393393',
  assets: {
    favicon: '/assets/favicon-mark.png',
    logoTransparent: '/assets/logo-transparent.png',
    crestForestTransparent: '/assets/crest-forest-transparent.png',
    crestLightTransparent: '/assets/crest-light-transparent.png',
    heroKanchenjunga: '/images/hero-kanchenjunga.webp',
    gatewayDarjeeling: '/images/gateway-darjeeling.webp',
    gatewaySikkim: '/images/gateway-sikkim.webp',
    sujalCharacter: '/assets/Characters/sujal.jpeg',
    bhaskarCharacter: '/assets/Characters/bhaskar.jpeg',
    chroniclesTrio: '/assets/Characters/three characters.jpeg',
  },
} as const

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.primaryWhatsAppBase}?text=${encodeURIComponent(message)}`
}

export type SeasonId = 'autumn' | 'winter' | 'spring'

export interface SeasonMood {
  id: SeasonId
  label: string
  months: string
  mountainNote: string
  heroSubline: string
}

export const SEASONS: readonly SeasonMood[] = [
  {
    id: 'autumn',
    label: 'Autumn Peaks',
    months: 'Oct – Nov',
    mountainNote: 'Crisp Kanchenjunga ridges, clear NH10 climbs, and bright high-pass skies.',
    heroSubline: 'Clear autumn visibility from Darjeeling tea hills to Gurudongmar.',
  },
  {
    id: 'winter',
    label: 'Winter Snow',
    months: 'Dec – Feb',
    mountainNote: 'Snow-covered high passes above Lachung, Tsomgo, Sela, and Dochula.',
    heroSubline: 'Winter snow corridors across North Sikkim, Tawang, and Bhutan.',
  },
  {
    id: 'spring',
    label: 'Spring Blooms',
    months: 'Mar – May',
    mountainNote: 'Rhododendrons across Yumthang and Singalila with mild valley mornings.',
    heroSubline: 'Spring ridge blooms from Singalila to Yumthang and Punakha.',
  },
] as const

export interface CallTimeSlot {
  id: string
  label: string
  hour24: number
  minute: number
}

export const CALL_TIME_SLOTS: readonly CallTimeSlot[] = [
  { id: '1030', label: '10:30 AM IST · Morning Pahadi Host', hour24: 10, minute: 30 },
  { id: '1230', label: '12:30 PM IST · Midday Desk', hour24: 12, minute: 30 },
  { id: '1530', label: '03:30 PM IST · Afternoon Slot', hour24: 15, minute: 30 },
  { id: '1800', label: '06:00 PM IST · Evening Pahadi Host', hour24: 18, minute: 0 },
  { id: '2000', label: '08:00 PM IST · Post-Work Call', hour24: 20, minute: 0 },
] as const
