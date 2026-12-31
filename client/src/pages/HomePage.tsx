import { PageHeader } from '@/components/PageHeader'
import { useData } from '@/data/data-context'
import { getCurrentUser } from '@/data/selectors'
import { greeting, todayLabel } from '@/lib/dates'
import { MyActions } from './home/MyActions'
import { NextMeeting } from './home/NextMeeting'
import { ProjectProgress } from './home/ProjectProgress'
import { RecentAgenda } from './home/RecentAgenda'

export default function HomePage() {
  const firstName = getCurrentUser(useData()).name.split(' ')[0]

  return (
    <>
      <PageHeader title={`${greeting()}, ${firstName}`} description={todayLabel()} />

      {/* Phone: one column, in DOM order (actions, meeting, projects, agenda).
          Desktop (lg): actions + agenda on the left two-thirds, meeting +
          projects on the right third, placed explicitly by row/column. */}
      <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
        <MyActions className="lg:col-span-2 lg:row-start-1" />
        <NextMeeting className="lg:col-start-3 lg:row-start-1" />
        <ProjectProgress className="lg:col-start-3 lg:row-start-2" />
        <RecentAgenda className="lg:col-span-2 lg:row-start-2" />
      </div>
    </>
  )
}
