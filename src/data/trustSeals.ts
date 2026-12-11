export interface TrustSealMeta {
  id: string
  title: string
  subtitle: string
  code: string
  image: string
  alt: string
}

export const PARTNER_TRUST_SEALS: readonly TrustSealMeta[] = [
  {
    id: 'sikkim-tourism',
    title: 'Sikkim Tourism',
    subtitle: 'Tourism & Civil Aviation Dept.',
    code: 'SK-AUTH',
    image: '/assets/authentication stamps/sikkim tourism.jpg',
    alt: 'Tourism and Civil Aviation Department Government of Sikkim stamp',
  },
  {
    id: 'darjeeling-cab',
    title: 'Darjeeling Cab Service',
    subtitle: 'Luxury Taxi Association',
    code: 'WB-HILL',
    image: '/assets/authentication stamps/darjeeling taxi association.jpg',
    alt: 'Darjeeling Luxury Taxi Association seal',
  },
  {
    id: 'tripadvisor',
    title: 'TripAdvisor',
    subtitle: 'Verified Traveler Listing',
    code: 'TA-VER',
    image: '/assets/authentication stamps/channels4_profile.jpg',
    alt: 'TripAdvisor verified travel listing mark',
  },
  {
    id: 'ehttoa',
    title: 'NIDHI+ & EHTTOA',
    subtitle: 'Ministry of Tourism Verified',
    code: 'EHTTOA',
    image: '/assets/authentication stamps/nidhi + verified.jpg',
    alt: 'Ministry of Tourism NIDHI Plus verified hospitality stamp',
  },
  {
    id: 'google-business',
    title: 'Udyam & Google Verified',
    subtitle: 'Govt. Recognized Desk',
    code: 'G-LOCAL',
    image: '/assets/authentication stamps/udhyam wb govt registered.jpg',
    alt: 'Udyam Registration Government Recognized enterprise badge',
  },
] as const
