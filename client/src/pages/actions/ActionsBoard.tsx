import { useState } from 'react'
import { sortActions } from '@/data/selectors'
import type { Action, ActionStatus } from '@/data/types'
import { ACTION_STATUSES, STATUS_TITLES } from '@/lib/labels'
import { ActionCard } from './ActionCard'

interface ActionsBoardProps {
  actions: Action[]
  onStatusChange: (id: string, status: ActionStatus) => void
  onEdit: (action: Action) => void
  onDelete: (action: Action) => void
}

// Desktop board (lg and up): one column per status. Cards can be dragged
// between columns using the browser's built-in drag and drop, which only
// works with a mouse; that's fine, because phones use the tabs instead and
// every card also has its status menu.
export function ActionsBoard({ actions, onStatusChange, onEdit, onDelete }: ActionsBoardProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [overStatus, setOverStatus] = useState<ActionStatus | null>(null)

  function endDrag() {
    setDraggingId(null)
    setOverStatus(null)
  }

  return (
    // Columns touch and stretch to equal height, so the lines between them and
    // under the headings run unbroken.
    <div className="hidden divide-x divide-line lg:grid lg:grid-cols-4">
      {ACTION_STATUSES.map((status) => {
        const items = sortActions(actions.filter((a) => a.status === status))
        const isTarget = overStatus === status

        return (
          <section
            key={status}
            aria-labelledby={`column-${status}`}
            onDragOver={(event) => {
              if (draggingId === null) return
              event.preventDefault() // allows dropping here
              if (overStatus !== status) setOverStatus(status)
            }}
            onDragLeave={(event) => {
              // Leaving for one of this column's own children doesn't count.
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setOverStatus(null)
              }
            }}
            onDrop={(event) => {
              event.preventDefault()
              const id = event.dataTransfer.getData('text/plain')
              const dragged = actions.find((a) => a.id === id)
              if (dragged && dragged.status !== status) onStatusChange(id, status)
              endDrag()
            }}
            className={`transition-colors ${
              isTarget ? 'bg-brand-soft ring-2 ring-brand ring-inset' : ''
            }`}
          >
            <h2
              id={`column-${status}`}
              className="flex items-baseline justify-between border-b border-line px-3 py-3 font-display text-lg font-semibold xl:px-4"
            >
              {STATUS_TITLES[status]}
              <span className="font-sans text-sm font-normal text-ink-muted">{items.length}</span>
            </h2>

            {items.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-ink-muted">Nothing here yet</p>
            ) : (
              <ul className="flex flex-col gap-3 p-2 xl:p-3">
                {items.map((action) => (
                  <li key={action.id}>
                    <ActionCard
                      action={action}
                      onStatusChange={onStatusChange}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      drag={{
                        isDragging: draggingId === action.id,
                        onDragStart: (event) => {
                          event.dataTransfer.setData('text/plain', action.id)
                          event.dataTransfer.effectAllowed = 'move'
                          setDraggingId(action.id)
                        },
                        onDragEnd: endDrag,
                      }}
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        )
      })}
    </div>
  )
}
