import { CalendarDays, FolderKanban, Pencil, Trash2, User } from 'lucide-react'
import type { DragEventHandler } from 'react'
import { useData } from '@/data/data-context'
import { getPerson, getProject } from '@/data/selectors'
import type { Action, ActionStatus } from '@/data/types'
import { actionDueLabel } from '@/lib/dates'
import { ACTIVE_STATUSES } from '@/lib/labels'
import { StatusMenu } from './StatusMenu'

const ICON_BUTTON =
  'cursor-pointer rounded-lg p-1.5 text-ink-muted hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-ink'

interface ActionCardProps {
  action: Action
  onStatusChange: (id: string, status: ActionStatus) => void
  onEdit: (action: Action) => void
  onDelete: (action: Action) => void
  /** Only given on the desktop board, where cards can be dragged. */
  drag?: {
    onDragStart: DragEventHandler<HTMLElement>
    onDragEnd: DragEventHandler<HTMLElement>
    isDragging: boolean
  }
}

// One action: what, who, when, which project, who added it, plus its status
// menu and edit / delete buttons. Used by both the board and the phone tabs.
export function ActionCard({ action, onStatusChange, onEdit, onDelete, drag }: ActionCardProps) {
  const data = useData()
  const owner = action.ownerId ? getPerson(data, action.ownerId) : undefined
  const project = action.projectId ? getProject(data, action.projectId) : undefined
  const creator = getPerson(data, action.createdById)
  const due = actionDueLabel(action.dueDate, ACTIVE_STATUSES.includes(action.status))
  const rejected = action.status === 'rejected'

  return (
    <article
      draggable={drag !== undefined}
      onDragStart={drag?.onDragStart}
      onDragEnd={drag?.onDragEnd}
      className={`rounded-xl border border-line bg-paper-raised p-3 ${
        drag ? 'cursor-grab active:cursor-grabbing' : ''
      } ${drag?.isDragging ? 'opacity-40' : ''}`}
    >
      <p className={`font-medium break-words ${rejected ? 'text-ink-muted line-through' : ''}`}>
        {action.title}
      </p>

      <ul className="mt-2 flex flex-col gap-1 text-sm">
        <li className={`flex items-center gap-1.5 ${owner ? '' : 'text-ink-muted'}`}>
          <User size={14} aria-hidden="true" className="shrink-0 text-ink-muted" />
          {owner?.name ?? 'Unassigned'}
        </li>
        <li
          className={`flex items-center gap-1.5 ${due.overdue ? 'font-medium text-danger' : 'text-ink-muted'}`}
        >
          <CalendarDays size={14} aria-hidden="true" className="shrink-0" />
          {due.text}
        </li>
        {project && (
          <li className="flex items-center gap-1.5 text-ink-muted">
            <FolderKanban size={14} aria-hidden="true" className="shrink-0" />
            {project.name}
          </li>
        )}
      </ul>

      <p className="mt-2 text-xs text-ink-muted">Added by {creator?.name ?? 'someone'}</p>

      {/* Wraps in narrow columns, so the buttons never run past the card. */}
      <div className="mt-3 flex flex-wrap items-center gap-1">
        <StatusMenu status={action.status} onChange={(status) => onStatusChange(action.id, status)} />
        <div className="ml-auto flex items-center">
          <button
            type="button"
            aria-label={`Edit "${action.title}"`}
            onClick={() => onEdit(action)}
            className={ICON_BUTTON}
          >
            <Pencil size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Delete "${action.title}"`}
            onClick={() => onDelete(action)}
            className={ICON_BUTTON}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
