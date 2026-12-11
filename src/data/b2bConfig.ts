export const PARTNER_CORRIDORS = [
  { id: 'sikkim-north', label: 'Sikkim & North Sikkim', fleetTag: 'Owned SK Fleet · PAP Ops' },
  { id: 'darjeeling-sikkim', label: 'Darjeeling + Gangtok Dual', fleetTag: 'Owned WB + SK Sync' },
  { id: 'meghalaya-assam', label: 'Meghalaya & Kaziranga', fleetTag: 'GAU Dedicated SUV / TT' },
  { id: 'bhutan-overland', label: 'Bhutan Overland', fleetTag: 'Jaigaon + Bhutan Fleet' },
  { id: 'arunachal-tawang', label: 'Arunachal & Tawang', fleetTag: 'ILP + Sela Frontier Ops' },
] as const

export const STAY_TIER_OPTIONS = [
  { id: 'economy', label: 'Economy Stays' },
  { id: 'standard', label: 'Standard Boutique' },
  { id: 'luxury', label: 'Luxury & Heritage' },
] as const

export type PartnerCorridorId = (typeof PARTNER_CORRIDORS)[number]['id']
export type PartnerStayId = (typeof STAY_TIER_OPTIONS)[number]['id']
