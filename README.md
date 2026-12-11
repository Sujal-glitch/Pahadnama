# Pahadnama Journeys

**Hosted by Locals. Crafted for the Mountains.**

Direct family and private journeys across Sikkim, Darjeeling, Bhutan, Meghalaya, Arunachal Pradesh, and Nepal.

## Stack
- React 19 + TypeScript + Vite 8 + Tailwind CSS v4
- Motion (`motion/react`), Lenis, Embla Carousel (`embla-carousel-react`), and `d3-geo` (OpenStreetMap ODbL topology)

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Lint
```bash
npm run lint
npm run build
```

## Free Hosting Ready
- **Cloudflare Pages / Netlify:** Includes `public/_redirects` (`/* /index.html 200`) and `public/_headers`. Build command: `npm run build`, output directory: `dist`.
- **Cloudflare Workers (Static Assets):** Deploy `dist/` with SPA fallback (`not_found_handling: "single-page-application"`).
- **Vercel:** Includes `vercel.json` with SPA rewrites and security headers. Import the GitHub repository and deploy directly.
