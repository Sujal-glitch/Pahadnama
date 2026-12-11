// Repeat-visit device cache: CacheFirst for immutable hashed bundles & fonts, SWR for media, NetworkFirst for HTML
const CACHE_NAME = 'pahadnama-v4'

const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/images/hero-kanchenjunga.webp',
  '/assets/crest-forest-transparent.png',
  '/assets/crest-light-transparent.png',
  '/assets/logo-transparent.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

function cachePutSafe(cacheName, request, response) {
  if (!response || !response.ok) return
  const copy = response.clone()
  caches.open(cacheName).then((cache) => cache.put(request, copy)).catch(() => {})
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)

  // Cache Google Fonts stylesheets & font files for instant typography on repeat loads
  if (url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((res) => {
            cachePutSafe(CACHE_NAME, request, res)
            return res
          })
      )
    )
    return
  }

  if (url.origin === 'https://fonts.googleapis.com') {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((res) => {
            cachePutSafe(CACHE_NAME, request, res)
            return res
          })
          .catch(() => cached)
        return cached || networkFetch
      })
    )
    return
  }

  if (url.origin !== self.location.origin) return

  // HTML navigations: NetworkFirst so deploys apply immediately, falling back to cached shell offline
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          cachePutSafe(CACHE_NAME, '/index.html', res)
          return res
        })
        .catch(() => caches.match('/index.html'))
    )
    return
  }

  // Vite content-hashed JS/CSS chunks: CacheFirst (immutable)
  if (url.pathname.startsWith('/assets/') && (url.pathname.endsWith('.js') || url.pathname.endsWith('.css'))) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((res) => {
            cachePutSafe(CACHE_NAME, request, res)
            return res
          })
      )
    )
    return
  }

  // Local WebP/PNG/JPG media: StaleWhileRevalidate for instant repeat paints
  if (url.pathname.startsWith('/images/') || url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((res) => {
            cachePutSafe(CACHE_NAME, request, res)
            return res
          })
          .catch(() => cached)
        return cached || networkFetch
      })
    )
  }
})
