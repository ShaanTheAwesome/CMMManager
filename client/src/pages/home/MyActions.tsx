import { Chip } from '@/components/Chip'
import { Section } from '@/components/Section'
import { useData } from '@/data/data-context'
import { getMyActions, getProject } from '@/data/selectors'
import { actionDueLabel } from '@/lib/dates'
import { STATUS_LABELS, STATUS_TONES } from '@/lib/labels'

const SHOWN = 4

// The logged-in person's actions that still need doing (Tasks and Ongoing),
// soonest due first. Leads the phone layout: "what do I owe?" should be
// answerable in seconds.
export function MyActions({ className }: { className?: string }) {
  const data = useData()
  const all = getMyActions(data)
  const shown = all.slice(0, SHOWN)

  return (
    <Section
      title="Your actions"
      linkTo="/actions"
      linkLabel={all.length > SHOWN ? `See all ${all.length}` : 'All actions'}
      className={className}
    >
      {shown.length === 0 ? (
        <p className="text-ink-muted">You are all caught up.</p>
      ) : (
        <ul className="divide-y divide-line">
          {shown.map((action) => {
            const due = actionDueLabel(action.dueDate, true)
            const project = action.projectId ? getProject(data, action.projectId) : undefined
            return (
              <li
                key={action.id}
                className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="font-medium">{action.title}</p>
                  <p
                    className={`mt-0.5 text-sm ${due.overdue ? 'font-medium text-danger' : 'text-ink-muted'}`}
                  >
                    {due.text}
                    {project && ` · ${project.name}`}
                  </p>
                </div>
                <Chip tone={STATUS_TONES[action.status]}>{STATUS_LABELS[action.status]}</Chip>
              </li>
            )
          })}
        </ul>
      )}
    </Section>
  )
}
