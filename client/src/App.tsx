import { Navigate, Route, Routes } from 'react-router'
import AppShell from '@/layout/AppShell'
import ActionsPage from '@/pages/ActionsPage'
import DesignPage from '@/pages/DesignPage'
import HomePage from '@/pages/HomePage'
import MeetingDetailPage from '@/pages/MeetingDetailPage'
import MeetingsPage from '@/pages/MeetingsPage'
import ProjectDetailPage from '@/pages/ProjectDetailPage'
import ProjectsPage from '@/pages/ProjectsPage'

// Every page renders inside AppShell (top bar + sidebar). The URL decides
// which page appears where <Outlet /> sits in the shell.
function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="meetings" element={<MeetingsPage />} />
        <Route path="meetings/:meetingId" element={<MeetingDetailPage />} />
        <Route path="actions" element={<ActionsPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:projectId" element={<ProjectDetailPage />} />
        <Route path="design" element={<DesignPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
