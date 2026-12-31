import { useState } from 'react'
import { Outlet } from 'react-router'
import { useData } from '@/data/data-context'
import { useMediaQuery } from '@/lib/useMediaQuery'
import { useTheme } from '@/lib/useTheme'
import { NameDialog } from './NameDialog'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

// The frame around every page: a top bar and a sidebar opened with its menu
// button. On desktop the sidebar sits beside the page and starts open; on a
// phone it starts closed and slides over the page. <Outlet /> is where the
// current page renders.
export default function AppShell() {
  const isDesktop = useMediaQuery('(min-width: 48rem)') // same as Tailwind's `md`
  const [desktopOpen, setDesktopOpen] = useState(true)
  const [phoneOpen, setPhoneOpen] = useState(false)
  const sidebarOpen = isDesktop ? desktopOpen : phoneOpen
  const coversPage = phoneOpen && !isDesktop

  const { theme, toggleTheme } = useTheme()
  const { userName, setUserName } = useData()
  const [changingName, setChangingName] = useState(false)

  function toggleSidebar() {
    if (isDesktop) setDesktopOpen((open) => !open)
    else setPhoneOpen((open) => !open)
  }

  return (
    <div
      onKeyDown={(event) => {
        if (event.key === 'Escape') setPhoneOpen(false)
      }}
      className={`min-h-dvh pt-14 md:transition-[padding] md:duration-200 motion-reduce:transition-none ${
        desktopOpen ? 'md:pl-60' : ''
      }`}
    >
      <Topbar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={toggleSidebar}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Dims the page behind the phone sidebar; tapping it closes the sidebar. */}
      <div
        aria-hidden="true"
        onClick={() => setPhoneOpen(false)}
        className={`fixed inset-0 z-20 touch-none bg-black/50 transition-opacity duration-200 motion-reduce:transition-none md:hidden ${
          coversPage ? '' : 'pointer-events-none opacity-0'
        }`}
      />
      <Sidebar
        open={sidebarOpen}
        onNavigate={() => setPhoneOpen(false)}
        onChangeName={() => {
          setPhoneOpen(false)
          setChangingName(true)
        }}
      />

      <main
        inert={coversPage}
        className="mx-auto w-full max-w-5xl px-4 pt-6 pb-12 md:px-8 md:pt-10"
      >
        <Outlet />
      </main>

      <NameDialog
        open={userName === null || changingName}
        name={userName}
        onSave={(name) => {
          setUserName(name)
          setChangingName(false)
        }}
        onCancel={() => setChangingName(false)}
      />
    </div>
  )
}
