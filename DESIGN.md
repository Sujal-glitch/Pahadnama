# DESIGN.md — Pahadnama Journeys Brand & Design System

## Brand Identity
- **Name:** Pahadnama Journeys (पहाड़नामा)
- **Tagline:** `"Hosted by Locals. Crafted for the Mountains."`
- **Voice:** Confident, warm, authoritative mountain-born hospitality. Visual-first editorial pacing with zero middleman jargon or robotic telemetry copy.

## Color Palette (Locked Tokens)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-parchment` | `#FAF6EE` | Primary editorial page & card canvas |
| `--color-parchment-deep` | `#F2ECE0` | Subtle alternating section background & secondary chip fill |
| `--color-forest` | `#11321B` | Primary Forest — display headings, body ink, primary CTAs, Arrival Book & Quest band |
| `--color-forest-secondary` | `#1F4E3D` | Secondary Forest — body copy, book spine, supporting labels |
| `--color-brass` | `#B8862D` | Antique Brass — accents, borders, focus rings, crest embossing ONLY (never small body text on `#FAF6EE`) |
| `--color-brass-deep` | `#8F651D` | High-contrast small-label brass on `#FAF6EE` |
| `--color-hairline` | `#D8D0C0` | Stone — subtle 1px borders and section hairlines |
| `--color-error` | `#8B261D` | Leakage / alert semantic contrast |

*Season-reactive surface overrides (`data-season="autumn" | "winter" | "spring"`) subtly shift parchment warmth and atmospheric scrims while preserving contrast >= 4.5:1.*

## Typography
- **Display:** `Instrument Serif` (headlines, slide deck titles, Arrival Book folio title)
- **Body & UI:** `Plus Jakarta Sans` (`font-size: 16px` base, `word-spacing: normal`, `letter-spacing: 0`)
- **Monospace Tags:** `JetBrains Mono` (altitudes, route codes, durations, permit codes ONLY)

## Verified Contact & Office Details (Exact Only)
- **Primary WhatsApp & Enquiry CTA:** `+91 9593753131` (`https://wa.me/919593753131`)
- **Secondary Desk:** `+91 7076393393`
- **Email:** `hello@pahadnama.online`
- **Registered Address:** `G-13 Shiva Complex, Medical More, Kadamtala, Darjeeling-734011`
- **Studio Credit:** `Crafted by Setu Creation Labs`

## Interaction, Motion & Layout Floor
- Smooth scroll via `Lenis` (`lerp: 0.08`, `smoothWheel: true`, fine-pointer only; native scroll on touch devices).
- GPU-composited `motion/react` animations only (`transform`, `opacity`, SVG `pathLength`), respecting `prefers-reduced-motion`.
- Interactive cursor/hover parallax gated behind `@media (pointer: fine)`.
- Unified Pointer Events + `touch-action: none` for drag/swing physics on mobile & desktop.
- Minimum `44×44px` tap targets, single scroll container inside `<dialog>` modals (`max-h-[85vh] overflow-y-auto`), and zero horizontal overflow (`320px`–`1440px+`).
- Toast feedback via `sonner` (`<Toaster position="bottom-center" />`); never `window.alert()`.
