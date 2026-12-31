import { ProgressSummary } from '@/components/ProgressSummary'
import { Section } from '@/components/Section'
import { useData } from '@/data/data-context'
import { getAllProjectProgress } from '@/data/selectors'

// One progress bar per project: how many milestones are done, and what's next.
export function ProjectProgress({ className }: { className?: string }) {
  const projects = getAllProjectProgress(useData())

  return (
    <Section title="Projects" linkTo="/projects" linkLabel="All projects" className={className}>
      {projects.length === 0 ? (
        <p className="text-ink-muted">No projects yet.</p>
      ) : (
        <ul className="flex flex-col gap-5">
          {projects.map((progress) => (
            <li key={progress.project.id}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="min-w-0 font-medium break-words">{progress.project.name}</p>
                <p className="shrink-0 text-sm text-ink-muted">
                  {progress.done} of {progress.total} done
                </p>
              </div>
              <ProgressSummary {...progress} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
