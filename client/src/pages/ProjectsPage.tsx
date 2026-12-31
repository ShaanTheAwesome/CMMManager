import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Button } from '@/components/Button'
import { PageHeader } from '@/components/PageHeader'
import { ProgressSummary } from '@/components/ProgressSummary'
import { useData } from '@/data/data-context'
import { getAllProjectProgress } from '@/data/selectors'
import { ProjectFormDialog } from './projects/ProjectFormDialog'

// Every project as a card; each opens its own page with the timeline.
export default function ProjectsPage() {
  const data = useData()
  const navigate = useNavigate()
  const [formOpen, setFormOpen] = useState(false)
  const projects = getAllProjectProgress(data)

  return (
    <>
      <PageHeader
        title="Projects"
        description="Timelines and milestones for each project."
        action={
          <Button className="inline-flex items-center gap-2" onClick={() => setFormOpen(true)}>
            <span aria-hidden="true">+</span>
            New project
          </Button>
        }
      />

      {projects.length === 0 ? (
        <p className="text-ink-muted">No projects yet.</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {projects.map((progress) => (
            <li key={progress.project.id}>
              <Link
                to={`/projects/${progress.project.id}`}
                className="block h-full rounded-2xl border border-line bg-paper-raised p-5 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="min-w-0 font-display text-xl font-semibold break-words">
                    {progress.project.name}
                  </h2>
                  <p className="shrink-0 text-sm text-ink-muted">
                    {progress.done} of {progress.total} done
                  </p>
                </div>
                {progress.project.description && (
                  <p className="mt-1 mb-3 text-sm text-ink-muted">{progress.project.description}</p>
                )}
                <ProgressSummary {...progress} />
              </Link>
            </li>
          ))}
        </ul>
      )}

      <ProjectFormDialog
        open={formOpen}
        project={null}
        onClose={() => setFormOpen(false)}
        onSave={(input) => navigate(`/projects/${data.addProject(input).id}`)}
      />
    </>
  )
}
