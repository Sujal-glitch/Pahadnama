import { useEffect, useState } from 'react'

/**
 * Switches between dedicated <DesktopView /> (>= 768px) and native-app <MobileAppView /> (< 768px)
 * inside the single pahadnama.online codebase without splitting SEO or data state.
 */
export function useIsMobileAppView(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
    return window.matchMedia('(max-width: 767px)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia('(max-width: 767px)')
    const sync = () => setIsMobile(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return isMobile
}
