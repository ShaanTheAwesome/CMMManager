import { useData } from '@/data/data-context'
import { getPerson } from '@/data/selectors'
import type { Action } from '@/data/types'
import { actionDueLabel } from '@/lib/dates'
import { ACTIVE_STATUSES, STATUS_LABELS, STATUS_TONES } from '@/lib/labels'
import { Chip } from './Chip'

// A read-only list of actions (who, when, status), used on the meeting and
// project pages.
export function ActionList({ actions }: { actions: Action[] }) {
  const data = useData()

  if (actions.length === 0) return <p className="text-ink-muted">No actions yet.</p>

  return (
    <ul className="divide-y divide-line">
      {actions.map((action) => {
        const due = actionDueLabel(action.dueDate, ACTIVE_STATUSES.includes(action.status))
        return (
          <li key={action.id} className="py-3 first:pt-0 last:pb-0">
            <div className="flex items-start justify-between gap-3">
              <p className="min-w-0 font-medium">{action.title}</p>
              <Chip tone={STATUS_TONES[action.status]}>{STATUS_LABELS[action.status]}</Chip>
            </div>
            <p className={`mt-0.5 text-sm ${due.overdue ? 'font-medium text-danger' : 'text-ink-muted'}`}>
              {(action.ownerId && getPerson(data, action.ownerId)?.name) || 'Unassigned'} · {due.text}
            </p>
          </li>
        )
      })}
    </ul>
  )
}
