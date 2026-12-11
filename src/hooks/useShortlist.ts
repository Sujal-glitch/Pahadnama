import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'pahadnama_shortlist_v2'

export function useShortlist() {
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return []
      const parsed: unknown = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds))
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [savedIds])

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }, [])

  const clearAll = useCallback(() => {
    setSavedIds([])
  }, [])

  return { savedIds, toggleSaved, clearAll }
}
