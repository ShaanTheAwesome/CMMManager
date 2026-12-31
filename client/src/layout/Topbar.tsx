import { Menu } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { Wordmark } from '@/components/Wordmark'
import { getPageTitle } from '@/lib/navigation'
import type { Theme } from '@/lib/useTheme'
import { ThemeToggle } from './ThemeToggle'
import { UserBadge } from './UserBadge'

interface TopbarProps {
  sidebarOpen: boolean
  onToggleSidebar: () => void
  theme: Theme
  onToggleTheme: () => void
}

// The top bar, on every screen size. The outer columns share the spare room
// equally, which keeps the page title centred: menu button + wordmark + light/dark toggle | current page | who is logged in.
export function Topbar({ sidebarOpen, onToggleSidebar, theme, onToggleTheme }: TopbarProps) {
  const { pathname } = useLocation()

  return (
    <header className="fixed inset-x-0 top-0 z-30 grid h-14 grid-cols-[1fr_auto_1fr] items-center border-b border-line bg-paper-raised px-4">
      <div className="-ml-2 flex items-center gap-0.5 md:ml-0 md:gap-2">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Hide navigation' : 'Show navigation'}
          aria-expanded={sidebarOpen}
          aria-controls="sidebar"
          className="cursor-pointer rounded-lg p-2 text-ink-muted hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
        >
          <Menu size={22} aria-hidden="true" />
        </button>
        <Link to="/">
          <Wordmark />
        </Link>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>

      <p className="text-center font-display text-lg font-semibold">{getPageTitle(pathname)}</p>

      <div className="max-w-full min-w-0 justify-self-end pl-2 md:pl-4">
        <UserBadge />
      </div>
    </header>
  )
}
