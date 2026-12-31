import { useLayoutEffect, useState } from 'react'
import { useMediaQuery } from './useMediaQuery'

export type Theme = 'light' | 'dark'

// index.html reads this same key before React loads, so the page never
// flashes the wrong colours. Keep the two in step.
const STORAGE_KEY = 'cmm-theme'

function savedChoice(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null // storage can be blocked, e.g. in private windows
  }
}

/**
 * Light or dark mode. Follows the phone or computer's own setting until the
 * person uses the toggle; from then on their choice is remembered.
 */
export function useTheme(): { theme: Theme; toggleTheme: () => void } {
  const [choice, setChoice] = useState(savedChoice)
  const deviceIsDark = useMediaQuery('(prefers-color-scheme: dark)')
  const theme = choice ?? (deviceIsDark ? 'dark' : 'light')

  // index.css switches the colours based on this attribute.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setChoice(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Not remembered, but the toggle still works for this visit.
    }
  }

  return { theme, toggleTheme }
}
