import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const BASE_URL = 'https://www.pahadnama.online'
const TODAY = new Date().toISOString().slice(0, 10)

const esc = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')

// Only indexable live 200 routes (exclude waitlist/login gates until unlocked)
const LIVE_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/faq', changefreq: 'weekly', priority: '0.9' },
  { path: '/chronicles', changefreq: 'weekly', priority: '0.85' },
  { path: '/quest', changefreq: 'monthly', priority: '0.8' },
]

// Extract verified circuit photos and their alt descriptions from packages.ts
const packagesSrc = readFileSync(resolve('src/data/packages.ts'), 'utf8')
const imageMatches = [...packagesSrc.matchAll(/image:\s*'([^']+)'\s*,\s*imageAlt:\s*'([^']+)'/g)]
const seenImages = new Set(['/images/hero-kanchenjunga.webp'])
const homeImages = [
  {
    loc: `${BASE_URL}/images/hero-kanchenjunga.webp`,
    title: 'Kanchenjunga dawn ridge over Darjeeling and Sikkim — Pahadnama Journeys',
  },
]

for (const [, imgPath, imgAlt] of imageMatches) {
  if (!seenImages.has(imgPath)) {
    seenImages.add(imgPath)
    homeImages.push({ loc: `${BASE_URL}${imgPath}`, title: imgAlt })
  }
}

// Future expansion: when /journeys unlocks in App.tsx, also map slug matches into /journeys/${slug}
const urlNodes = LIVE_ROUTES.map((route) => {
  const imageXml =
    route.path === '/'
      ? homeImages
          .map(
            (img) =>
              `    <image:image>\n      <image:loc>${esc(img.loc)}</image:loc>\n      <image:title>${esc(img.title)}</image:title>\n    </image:image>`
          )
          .join('\n') + '\n'
      : ''

  return `  <url>
    <loc>${BASE_URL}${route.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
${imageXml}  </url>`
}).join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes}
</urlset>
`

writeFileSync(resolve('public/sitemap.xml'), xml, 'utf8')
console.log(`Generated public/sitemap.xml (${LIVE_ROUTES.length} routes, ${homeImages.length} images)`)
