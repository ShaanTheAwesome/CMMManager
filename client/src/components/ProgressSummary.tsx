import type { ProjectProgress } from '@/data/selectors'
import { milestoneLabel } from '@/lib/dates'

// A project's progress bar, with the next unfinished milestone underneath.
// Used on Home, the projects list and a project's own page.
export function ProgressSummary({ project, done, total, nextMilestone }: ProjectProgress) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)
  const next = nextMilestone && milestoneLabel(nextMilestone)

  return (
    <>
      <div
        role="progressbar"
        aria-label={`${project.name} progress`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="mt-2 h-2 overflow-hidden rounded-full bg-line"
      >
        <div className="h-full rounded-full bg-brand" style={{ width: `${percent}%` }} />
      </div>
      {nextMilestone && next && (
        <p className="mt-2 text-sm text-ink-muted">
          Next: {nextMilestone.title} ·{' '}
          <span className={next.late ? 'font-medium text-danger' : ''}>{next.text}</span>
        </p>
      )}
    </>
  )
}
