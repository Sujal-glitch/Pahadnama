import { LazyMotion, MotionConfig } from 'motion/react'
import { lazy, Suspense, useCallback, useEffect, useState, useTransition } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Toaster, toast } from 'sonner'
import { DividerRidgeContour } from './assets/pahadnama-brand'
import { BelowHeroStrip } from './components/BelowHeroStrip'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HostsBridgeSection } from './components/HostsBridgeSection'
import { HowWeHostSection } from './components/HowWeHostSection'
import { MobileAppHomeView } from './components/MobileAppHomeView'
import { Navbar } from './components/Navbar'
import { QuickPlannerDrawer } from './components/QuickPlannerDrawer'
import { ScheduleCallModal } from './components/ScheduleCallModal'
import { TrustSealsBanner } from './components/TrustSealsBanner'
import type { GatewayId, PackageTypeId } from './data/builderRoutes'
import type { CabCategoryId, StayTierId } from './data/fleetAndStays'
import { TRAVELLER_PERSONAS, type TravellerPersonaId } from './data/groundIntelligence'
import type { SignaturePackage } from './data/packages'
import { SEASONS, type SeasonId } from './data/siteConfig'
import { useIsMobileAppView } from './hooks/useViewportMode'

const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default)
const SeasonAtmosphere = lazy(() =>
  import('./components/SeasonAtmosphere').then((mod) => ({ default: mod.SeasonAtmosphere }))
)
const SignaturePackagesSection = lazy(() =>
  import('./components/SignaturePackagesSection').then((mod) => ({
    default: mod.SignaturePackagesSection,
  }))
)
const VisualSearchShowcase = lazy(() =>
  import('./components/VisualSearchShowcase').then((mod) => ({
    default: mod.VisualSearchShowcase,
  }))
)
const DirectFleetSplitBanner = lazy(() =>
  import('./components/DirectFleetSplitBanner').then((mod) => ({
    default: mod.DirectFleetSplitBanner,
  }))
)
const PackageModal = lazy(() =>
  import('./components/PackageModal').then((mod) => ({ default: mod.PackageModal }))
)
const ArrivalBookSection = lazy(() =>
  import('./components/ArrivalBookSection').then((mod) => ({
    default: mod.ArrivalBookSection,
  }))
)
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((mod) => ({
    default: mod.FaqSection,
  }))
)
const QuestTeaserBand = lazy(() =>
  import('./components/QuestTeaserBand').then((mod) => ({
    default: mod.QuestTeaserBand,
  }))
)
const ChroniclesPage = lazy(() =>
  import('./pages/ChroniclesPage').then((mod) => ({ default: mod.ChroniclesPage }))
)
const QuestPage = lazy(() =>
  import('./pages/QuestPage').then((mod) => ({ default: mod.QuestPage }))
)
const ComingSoonBoard = lazy(() =>
  import('./pages/ComingSoonBoard').then((mod) => ({ default: mod.ComingSoonBoard }))
)
const LoginPage = lazy(() =>
  import('./pages/LoginPage').then((mod) => ({ default: mod.LoginPage }))
)
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((mod) => ({ default: mod.FaqPage }))
)

function SectionPlaceholder({ id, label }: { id: string; label: string }) {
  return (
    <section
      id={id}
      aria-label={`${label} loading`}
      className="min-h-[24rem] border-t border-hairline bg-parchment py-16 sm:py-24"
    />
  )
}

function RouteFallback() {
  return (
    <div className="flex min-h-dvh flex-col bg-parchment text-forest">
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <p className="font-mono-tag text-sm text-forest-secondary">Opening mountain room…</p>
      </main>
    </div>
  )
}

function HomePage() {
  const navigate = useNavigate()
  const isMobileAppView = useIsMobileAppView()
  const [seasonId, setSeasonId] = useState<SeasonId>('autumn')
  const [isPendingSeason, startTransition] = useTransition()
  const [surname, setSurname] = useState('Sharma')
  const [gatewayId, setGatewayId] = useState<GatewayId>('ixb')
  const [scheduleCallOpen, setScheduleCallOpen] = useState(false)
  const [scheduleCallNote, setScheduleCallNote] = useState('')
  const [quickPlannerOpen, setQuickPlannerOpen] = useState(false)
  const [activeModalPkg, setActiveModalPkg] = useState<SignaturePackage | null>(null)
  const [showAtmosphere, setShowAtmosphere] = useState(false)
  const [personaId, setPersonaId] = useState<TravellerPersonaId>('family-kids')
  const [stayTier, setStayTier] = useState<StayTierId>('standard')
  const [cabId, setCabId] = useState<CabCategoryId>('6-7-seater')

  const handlePersonaChange = useCallback((nextPersona: TravellerPersonaId) => {
    setPersonaId(nextPersona)
    const matched = TRAVELLER_PERSONAS.find((p) => p.id === nextPersona)
    if (matched) {
      setCabId(matched.idealCabId)
    }
  }, [])

  const activeSeason = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[0]

  useEffect(() => {
    document.documentElement.setAttribute('data-season', seasonId)
  }, [seasonId])

  useEffect(() => {
    if (isMobileAppView) return
    const timer = window.setTimeout(() => setShowAtmosphere(true), 900)
    return () => window.clearTimeout(timer)
  }, [isMobileAppView])

  const handleSelectSeason = (nextSeason: SeasonId) => {
    startTransition(() => {
      setSeasonId(nextSeason)
    })
  }

  const handleCustomizePackage = useCallback(
    (nextGateway: GatewayId, stopIds: readonly string[], packageType?: PackageTypeId) => {
      toast.success('Opening route inside Interactive Atlas.')
      const params = new URLSearchParams({
        gw: nextGateway,
        stops: stopIds.join(','),
        ...(packageType ? { style: packageType } : {}),
      })
      void navigate(`/atlas?${params.toString()}`)
    },
    [navigate]
  )

  return (
    <>
      {isMobileAppView ? (
        <MobileAppHomeView
          season={activeSeason}
          surname={surname}
          personaId={personaId}
          stayTier={stayTier}
          cabId={cabId}
          onSurnameChange={setSurname}
          onPersonaChange={handlePersonaChange}
          onStayTierChange={setStayTier}
          onCabIdChange={setCabId}
          onSelectSeason={handleSelectSeason}
          onOpenQuickPlanner={() => setQuickPlannerOpen(true)}
          onOpenScheduleCall={() => {
            setScheduleCallNote('')
            setScheduleCallOpen(true)
          }}
          onOpenPackageModal={setActiveModalPkg}
        />
      ) : (
        <div className="min-h-dvh bg-parchment text-forest">
          <Navbar
            onOpenScheduleCall={() => {
              setScheduleCallNote('')
              setScheduleCallOpen(true)
            }}
          />
          <main id="main-content">
            <Hero
              season={activeSeason}
              isPendingSeason={isPendingSeason}
              onSelectSeason={handleSelectSeason}
              onOpenQuickPlanner={() => setQuickPlannerOpen(true)}
              onOpenScheduleCall={() => {
                setScheduleCallNote('')
                setScheduleCallOpen(true)
              }}
            />

            <BelowHeroStrip />

            <Suspense fallback={<SectionPlaceholder id="visual-search-atlas" label="Explore Northeast Corridors" />}>
              <VisualSearchShowcase
                onSelectPackage={setActiveModalPkg}
                onOpenQuickPlanner={() => setQuickPlannerOpen(true)}
              />
            </Suspense>

            <Suspense fallback={<SectionPlaceholder id="signature-packages" label="All-Northeast Flagship Journeys" />}>
              <SignaturePackagesSection
                personaId={personaId}
                stayTier={stayTier}
                cabId={cabId}
                onPersonaChange={handlePersonaChange}
                onStayTierChange={setStayTier}
                onCabIdChange={setCabId}
                onCustomizePackage={handleCustomizePackage}
                onSelectPackage={setActiveModalPkg}
              />
            </Suspense>

            <div className="cv-auto">
              <HostsBridgeSection />
            </div>

            <div className="cv-auto">
              <TrustSealsBanner />
            </div>

            <div className="cv-auto">
              <Suspense fallback={<SectionPlaceholder id="direct-fleet-proof" label="Direct Northeast Fleet" />}>
                <DirectFleetSplitBanner onOpenQuickPlanner={() => setQuickPlannerOpen(true)} />
              </Suspense>
            </div>

            <div className="cv-auto">
              <HowWeHostSection />
            </div>

            <DividerRidgeContour className="bg-parchment py-2" />

            <div className="cv-auto">
              <Suspense fallback={<SectionPlaceholder id="arrival-book" label="The Sharma Pahadnama Journey" />}>
                <ArrivalBookSection
                  surname={surname}
                  onSurnameChange={setSurname}
                  gatewayId={gatewayId}
                  onGatewayChange={setGatewayId}
                />
              </Suspense>
            </div>

            <div className="cv-auto">
              <Suspense fallback={<SectionPlaceholder id="quest-teaser" label="Animated series and quest teaser" />}>
                <QuestTeaserBand />
              </Suspense>
            </div>

            <div className="cv-auto">
              <Suspense fallback={<SectionPlaceholder id="verified-faqs" label="Quick mountain rules and permits" />}>
                <FaqSection />
              </Suspense>
            </div>
          </main>
          <Footer />
        </div>
      )}

      {showAtmosphere && (
        <Suspense fallback={null}>
          <SeasonAtmosphere seasonId={seasonId} />
        </Suspense>
      )}

      <ScheduleCallModal
        open={scheduleCallOpen}
        initialNote={scheduleCallNote}
        onClose={() => setScheduleCallOpen(false)}
      />

      <QuickPlannerDrawer
        open={quickPlannerOpen}
        onClose={() => setQuickPlannerOpen(false)}
        onOpenScheduleCall={(note) => {
          setScheduleCallNote(note)
          setScheduleCallOpen(true)
        }}
      />

      {activeModalPkg && (
        <Suspense fallback={null}>
          <PackageModal
            key={activeModalPkg.id}
            pkg={activeModalPkg}
            personaId={personaId}
            stayTier={stayTier}
            cabId={cabId}
            onCustomize={(gw, stops) => {
              const style = activeModalPkg.packageTypes[0]
              setActiveModalPkg(null)
              handleCustomizePackage(gw, stops, style)
            }}
            onScheduleHost={(note) => {
              setActiveModalPkg(null)
              setScheduleCallNote(note)
              setScheduleCallOpen(true)
            }}
            onClose={() => setActiveModalPkg(null)}
          />
        </Suspense>
      )}
    </>
  )
}

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Pahadnama Journeys | Direct Northeast India, Sikkim, Darjeeling & Bhutan Travel',
    description:
      'Rooted in Darjeeling & Sikkim, commanding direct local ground operations across Meghalaya, Bhutan, Arunachal Pradesh, Kaziranga, and Eastern Nepal with zero middlemen.',
  },
  '/chronicles': {
    title: 'Pahadnama Chronicles | Tara, Chacha & Pahadi Host E-Book & Stories',
    description:
      'Explore Northeast mountain stories, preview The Sharma Pahadnama digital E-Book, and follow Tara, Chacha, and Pahadi Host myth-buster dialogue strips.',
  },
  '/quest': {
    title: 'Pahadnama Quest Hub | Test Mountain Permit Rules & Unlock Trip Perks',
    description:
      'Play 4 Himalayan permit and road checks featuring Tara, Chacha, and Pahadi Host to unlock QUEST trip credits.',
  },
  '/login': {
    title: 'Guest E-Book Login | Pahadnama Journeys',
    description:
      'Preview the upcoming Guest E-Book portal for The Pahadnama Keepsake Edition.',
  },
  '/atlas': {
    title: 'Interactive Atlas (VIP Pre-Access) | Pahadnama Journeys',
    description:
      'Join VIP pre-access for the interactive Northeast & Eastern Himalayan road-map builder.',
  },
  '/journeys': {
    title: 'All-Northeast Journeys (VIP Pre-Access) | Pahadnama Journeys',
    description:
      'Join VIP pre-access for curated Northeast India, Sikkim, Darjeeling, Meghalaya, Bhutan, and Arunachal itineraries.',
  },
  '/b2b': {
    title: 'Confidential B2B Partner Desk | Pahadnama Journeys',
    description:
      'Apply for the Pahadnama Journeys Confidential B2B Inner-Circle Partner Desk across Sikkim, Darjeeling, and the Northeast.',
  },
}

function SmoothScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (pathname !== '/faq') {
      const meta = ROUTE_META[pathname] ?? ROUTE_META['/']
      document.title = meta.title
      const descEl = document.querySelector('meta[name="description"]')
      if (descEl) descEl.setAttribute('content', meta.description)
    }
    const canonicalEl = document.querySelector('link[rel="canonical"]')
    if (canonicalEl) {
      canonicalEl.setAttribute(
        'href',
        `https://www.pahadnama.online${pathname === '/' ? '/' : pathname}`
      )
    }
    const robotsEl = document.querySelector('meta[name="robots"]')
    if (robotsEl) {
      const isGate =
        pathname.startsWith('/journeys') ||
        pathname.startsWith('/atlas') ||
        pathname.startsWith('/b2b') ||
        pathname === '/login'
      robotsEl.setAttribute(
        'content',
        isGate
          ? 'noindex, follow'
          : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      )
    }
  }, [pathname])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const isFinePointer = window.matchMedia('(pointer: fine)').matches

    if (prefersReducedMotion || !isFinePointer) {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'auto' })
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
      return
    }

    let lenisInstance: import('lenis').default | null = null
    let rafId = 0
    let cancelled = false

    void import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      lenisInstance = new Lenis({
        lerp: 0.08,
        smoothWheel: true,
        syncTouch: false,
      })

      const raf = (time: number) => {
        lenisInstance?.raf(time)
        rafId = window.requestAnimationFrame(raf)
      }
      rafId = window.requestAnimationFrame(raf)

      if (hash) {
        const target = document.getElementById(hash.slice(1))
        if (target) {
          lenisInstance.scrollTo(target, { offset: -72 })
        }
      } else {
        lenisInstance.scrollTo(0, { immediate: true })
      }
    })

    return () => {
      cancelled = true
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
      lenisInstance?.destroy()
    }
  }, [pathname, hash])

  return null
}

export function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <SmoothScrollManager />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/journeys" element={<ComingSoonBoard module="journeys" />} />
              <Route path="/journeys/:slug" element={<ComingSoonBoard module="journeys" />} />
              <Route path="/atlas" element={<ComingSoonBoard module="atlas" />} />
              <Route path="/chronicles" element={<ChroniclesPage />} />
              <Route path="/b2b" element={<ComingSoonBoard module="b2b" />} />
              <Route path="/b2b/portal" element={<ComingSoonBoard module="b2b" />} />
              <Route path="/quest" element={<QuestPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
          <Toaster
            position="bottom-center"
            toastOptions={{
              style: {
                background: '#11321B',
                color: '#FAF6EE',
                border: '1px solid #B8862D',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              },
            }}
          />
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
