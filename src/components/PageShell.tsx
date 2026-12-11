import { useState, type ReactNode } from 'react'
import { useIsMobileAppView } from '../hooks/useViewportMode'
import { Footer } from './Footer'
import { MobileAppBottomDock, MobileAppTopBar } from './MobileAppNavDock'
import { Navbar } from './Navbar'
import { ScheduleCallModal } from './ScheduleCallModal'

interface PageShellProps {
  children: ReactNode
  initialCallNote?: string
}

/**
 * Shared route shell automatically swapping between <DesktopView /> (Navbar + Footer)
 * and native <MobileAppView /> (MobileAppTopBar + MobileAppBottomDock) inside one codebase.
 */
export function PageShell({ children, initialCallNote = '' }: PageShellProps) {
  const isMobileAppView = useIsMobileAppView()
  const [scheduleOpen, setScheduleOpen] = useState(false)

  return (
    <div className={`flex min-h-dvh flex-col bg-parchment text-forest ${isMobileAppView ? 'pb-20' : ''}`}>
      {isMobileAppView ? (
        <MobileAppTopBar />
      ) : (
        <Navbar onOpenScheduleCall={() => setScheduleOpen(true)} />
      )}

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {isMobileAppView ? <MobileAppBottomDock /> : <Footer />}

      <ScheduleCallModal
        open={scheduleOpen}
        initialNote={initialCallNote}
        onClose={() => setScheduleOpen(false)}
      />
    </div>
  )
}
