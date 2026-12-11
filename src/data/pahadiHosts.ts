import { BRAND } from './siteConfig'

export type HostId = 'sujal' | 'bhaskar'

export interface PahadiHostProfile {
  id: HostId
  name: string
  codename: string
  role: string
  desk: string
  accent: 'amber' | 'emerald'
  image: string
  alt: string
  bio: string
  stats: readonly { label: string; value: number }[]
  abilities: readonly string[]
}

export const PAHAD_HOSTS: readonly PahadiHostProfile[] = [
  {
    id: 'sujal',
    name: 'Sujal',
    codename: 'EXPERIENCE & STORY LEAD',
    role: 'Experience Curator · Meghalaya Travel Certified',
    desk: 'Meghalaya · Darjeeling · Bhutan · Brand Experience',
    accent: 'amber',
    image: BRAND.assets.sujalCharacter,
    alt: 'Sujal, Experience Curator and Brand Storytelling Lead at Pahadnama Journeys',
    bio: 'Meghalaya Travel Certified specialist crafting guest pacing, mountain storytelling, and calm end-to-end trip experiences across the entire Northeast and Bhutan.',
    stats: [
      { label: 'Guest Experience & Pacing', value: 97 },
      { label: 'Meghalaya & Offbeat Curation', value: 96 },
      { label: 'Mountain Storytelling & Care', value: 96 },
    ],
    abilities: [
      'Meghalaya Travel Certified',
      'Experience & Story Curator',
      'Northeast & Bhutan Pacing',
    ],
  },
  {
    id: 'bhaskar',
    name: 'Bhaskar',
    codename: 'FLEET & ROUTE ARCHITECT',
    role: 'Fleet Ops Lead · Sikkim Licensed Tour Guide',
    desk: 'Owned WB & SK Fleet · North Sikkim · Arunachal · Border Ops',
    accent: 'emerald',
    image: BRAND.assets.bhaskarCharacter,
    alt: 'Bhaskar, Fleet Operations Lead and Sikkim Licensed Tour Guide at Pahadnama Journeys',
    bio: 'Sikkim Licensed Tour Guide and local fleet owner engineering package logistics, border swaps, high-pass permits, and reliable Northeast vehicle dispatch.',
    stats: [
      { label: 'Owned Fleet & Cab Dispatch', value: 97 },
      { label: 'Sikkim & Frontier Permits', value: 96 },
      { label: 'Package & Route Engineering', value: 96 },
    ],
    abilities: [
      'Sikkim Licensed Tour Guide',
      'Owned Local Cab Fleet',
      'High-Pass & Route Architect',
    ],
  },
] as const
