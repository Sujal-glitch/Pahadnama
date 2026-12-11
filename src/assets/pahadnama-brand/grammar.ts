/**
 * Pahadnama Journeys Proprietary Drafting Grammar
 * - 24x24 grid with 2px outer trim (20x20 live area)
 * - Dual-stroke hierarchy: 1.25px primary + 0.75px secondary (0.62 opacity)
 * - Max 1 Antique Brass (#B8862D) focal accent per glyph
 * - Pure geometric primitives only (zero <filter> or <feDropShadow>)
 */
export const BRAND_SVG = {
  viewBox: '0 0 24 24',
  strokePrimary: 1.25,
  strokeSecondary: 0.75,
  secondaryOpacity: 0.62,
  brass: '#B8862D',
  brassLight: '#E2B459',
  forest: '#11321B',
  parchment: '#FAF6EE',
  stone: '#D8D0C0',
  linejoin: 'miter' as const,
  miterlimit: 3,
} as const
