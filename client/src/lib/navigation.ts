import { CalendarDays, FolderKanban, House, ListChecks } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
}

// The four main sections. The sidebar reads this list, so renaming a section
// or adding one is a one-place change. Labels are placeholders and may be
// renamed later.
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', icon: House },
  { label: 'Meetings', to: '/meetings', icon: CalendarDays },
  { label: 'Actions', to: '/actions', icon: ListChecks },
  { label: 'Projects', to: '/projects', icon: FolderKanban },
]

// Pages that exist but aren't in the navigation.
const EXTRA_TITLES: Record<string, string> = { '/design': 'Design' }

/** The name of the page at `pathname`, shown in the middle of the top bar. */
export function getPageTitle(pathname: string): string {
  if (pathname in EXTRA_TITLES) return EXTRA_TITLES[pathname]
  const match = NAV_ITEMS.find(({ to }) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`),
  )
  return match?.label ?? ''
}
