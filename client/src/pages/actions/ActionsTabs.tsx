import { useState } from 'react'
import { sortActions } from '@/data/selectors'
import type { Action, ActionStatus } from '@/data/types'
import { ACTION_STATUSES, STATUS_TITLES } from '@/lib/labels'
import { ActionCard } from './ActionCard'

interface ActionsTabsProps {
  actions: Action[]
  onStatusChange: (id: string, status: ActionStatus) => void
  onEdit: (action: Action) => void
  onDelete: (action: Action) => void
}

// Phone and tablet (below lg): one status column at a time, picked with tabs.
// Starts on Tasks.
export function ActionsTabs({ actions, onStatusChange, onEdit, onDelete }: ActionsTabsProps) {
  const [tab, setTab] = useState<ActionStatus>('task')
  const items = sortActions(actions.filter((a) => a.status === tab))

  return (
    <div className="lg:hidden">
      <div
        role="tablist"
        aria-label="Action status"
        className="mb-4 flex overflow-x-auto rounded-xl border-2 border-ink p-0.5 [scrollbar-width:none]"
      >
        {ACTION_STATUSES.map((status) => {
          const selected = status === tab
          const count = actions.filter((a) => a.status === status).length
          return (
            <button
              key={status}
              type="button"
              role="tab"
              id={`tab-${status}`}
              aria-selected={selected}
              aria-controls="actions-tabpanel"
              onClick={() => setTab(status)}
              className={`flex flex-1 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-[13px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                selected ? 'bg-ink text-paper-raised' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {STATUS_TITLES[status]}
              <span className={`text-xs font-medium ${selected ? 'text-paper-raised/80' : ''}`}>{count}</span>
            </button>
          )
        })}
      </div>

      <div role="tabpanel" id="actions-tabpanel" aria-labelledby={`tab-${tab}`}>
        {items.length === 0 ? (
          <p className="rounded-xl border-2 border-dashed border-line px-3 py-8 text-center text-sm text-ink-muted">
            Nothing in {STATUS_TITLES[tab]} yet
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {items.map((action) => (
              <li key={action.id}>
                <ActionCard
                  action={action}
                  onStatusChange={onStatusChange}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
