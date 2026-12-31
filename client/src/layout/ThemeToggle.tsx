import { Moon, Sun } from 'lucide-react'
import type { Theme } from '@/lib/useTheme'

interface ThemeToggleProps {
  theme: Theme
  onToggle: () => void
}

// Sits beside the wordmark. The icon shows the mode you would switch to: a
// crescent moon in light mode, a sun in dark mode.
export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const Icon = theme === 'dark' ? Sun : Moon

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="cursor-pointer rounded-lg p-2 text-ink-muted hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
    >
      <Icon size={20} aria-hidden="true" />
    </button>
  )
}
