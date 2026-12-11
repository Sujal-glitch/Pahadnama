export interface VerifiedFaq {
  id: string
  question: string
  answer: string
  category: 'Permits & IDs' | 'Fleet & Roads' | 'Planning & Booking'
}

export const VERIFIED_FAQS: readonly VerifiedFaq[] = [
  {
    id: 'faq-sikkim-aadhaar',
    category: 'Permits & IDs',
    question: 'Is Aadhaar card accepted for Sikkim Protected Area Permits or Bhutan entry?',
    answer:
      'No. Aadhaar is not accepted for Sikkim PAP/RAP permits or Bhutan entry. For Sikkim, Indian guests must carry an original Voter ID, Indian Passport, or Driving Licence (plus Birth Certificate + Govt ID for minors). For Bhutan, carry only an original Passport (6+ months valid) or original Voter ID.',
  },
  {
    id: 'faq-wb-sk-fleet',
    category: 'Fleet & Roads',
    question: 'Why do vehicles swap at Rangpo between Darjeeling (WB) and Sikkim (SK)?',
    answer:
      'Under regional transport rules, West Bengal (WB) taxis cannot conduct local sightseeing inside Sikkim, and Sikkim (SK) taxis cannot pick up at Bagdogra (IXB) or NJP or run Darjeeling local sightseeing. Pahadnama runs both WB and SK desks from one point so swaps at Rangpo or Melli happen cleanly.',
  },
  {
    id: 'faq-bhutan-sdf',
    category: 'Permits & IDs',
    question: 'What is the Bhutan Sustainable Development Fee (SDF) for Indian travellers?',
    answer:
      'The verified statutory Indian SDF for Bhutan is ₹1,200 per night for adults, ₹600 per night for children aged 6–12, and free for children under 6—with a 24-hour Phuentsholing border-town waiver.',
  },
  {
    id: 'faq-gurudongmar-children',
    category: 'Planning & Booking',
    question: 'Can children under 5 years old visit Gurudongmar Lake (17,100–17,800 ft)?',
    answer:
      'High-altitude clearance and suitability for children under 5 and senior travellers with respiratory or cardiac conditions are confirmed per travel date—we recommend calmer valley circuits like Yumthang, Pelling, or Darjeeling for young toddlers.',
  },
  {
    id: 'faq-nathula-monday',
    category: 'Fleet & Roads',
    question: 'When is Nathula Pass open or closed for tourists?',
    answer:
      'Nathula Pass remains closed on Mondays (and specific army maintenance days confirmed per travel date). It is also closed to foreign nationals and OCI cardholders under current permit rules.',
  },
  {
    id: 'faq-suv-rule',
    category: 'Fleet & Roads',
    question: 'Why are high-clearance SUVs required on North Sikkim and Sandakphu routes?',
    answer:
      'Steep mountain grades, snow ruts, and river crossings above Chungthang require high-clearance hill SUVs (Sumo, Bolero, Innova, Xylo) rather than low-clearance city hatchbacks or sedans. On Sandakphu, certified Manebhanjan 4x4 Land Rovers handle the Singalila ridge.',
  },
  {
    id: 'faq-chungthang-fork',
    category: 'Fleet & Roads',
    question: 'Can we drive directly from Lachen (Gurudongmar) to Lachung (Yumthang)?',
    answer:
      'No. There is no lateral connecting road between Lachen and Lachung. Every North Sikkim route branches separately at Chungthang: Gangtok → Mangan → Toong → Chungthang → Lachen, and separately Chungthang → Lachung.',
  },
  {
    id: 'faq-snow-closure',
    category: 'Planning & Booking',
    question: 'What happens if heavy snow or a landslide closes a high mountain pass?',
    answer:
      'Weather and army closures are beyond any operator’s control. When a pass closes, our Darjeeling and Gangtok desk alerts you early and pivots transparently to open valley routes (such as Lava–Algarah, Pelling, or East Sikkim lower ridges) with zero abandonment.',
  },
] as const
