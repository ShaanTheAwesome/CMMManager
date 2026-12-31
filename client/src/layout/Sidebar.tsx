import { UserPen } from 'lucide-react'
import { NavLink } from 'react-router'
import { NAV_ITEMS } from '@/lib/navigation'

interface SidebarProps {
  open: boolean
  /** A page was picked (phones close the sidebar). */
  onNavigate: () => void
  onChangeName: () => void
}

// The navigation, sitting under the top bar. The top bar's menu button slides
// it in and out. Same on desktop and phones, except that on a phone it covers
// part of the page (see AppShell).
export function Sidebar({ open, onNavigate, onChangeName }: SidebarProps) {
  return (
    <aside
      id="sidebar"
      // `inert` while collapsed keeps the off-screen links out of the tab order.
      inert={!open}
      className={`fixed top-14 bottom-0 left-0 z-20 flex w-60 flex-col overflow-y-auto border-r border-line bg-paper-raised p-5 transition-transform duration-200 motion-reduce:transition-none ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <nav aria-label="Main">
        <ul className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-brand-soft text-brand-deep'
                      : 'text-ink-muted hover:bg-paper hover:text-ink'
                  }`
                }
              >
                <Icon size={20} aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Temporary, until there are real accounts to log out of. */}
      <button
        type="button"
        onClick={onChangeName}
        className="mt-auto flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-ink-muted hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
      >
        <UserPen size={20} aria-hidden="true" />
        Change name
      </button>
    </aside>
  )
}
