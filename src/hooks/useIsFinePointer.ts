import { useSyncExternalStore } from 'react'

const FINE_POINTER_QUERY = '(pointer: fine)'

function subscribe(callback: () => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {}
  }
  const mq = window.matchMedia(FINE_POINTER_QUERY)
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

function getSnapshot(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(FINE_POINTER_QUERY).matches
}

function getServerSnapshot(): boolean {
  return false
}

/**
 * Returns true only when the primary pointing device supports fine hover/cursor tracking.
 * Prevents touch devices from attaching pointer parallax, magnetic pull, or spotlight listeners.
 */
export function useIsFinePointer(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
