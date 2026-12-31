import { useState } from 'react'
import { Button } from '@/components/Button'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { PageHeader } from '@/components/PageHeader'
import { useData } from '@/data/data-context'
import type { Action, ActionStatus } from '@/data/types'
import { ActionFormDialog } from './actions/ActionFormDialog'
import { ActionsBoard } from './actions/ActionsBoard'
import { ActionsTabs } from './actions/ActionsTabs'

// The action register. Desktop gets a board (one column per status, drag
// cards between them); phones and tablets get one column at a time via tabs.
// Both render here; CSS shows the right one for the screen width.
export default function ActionsPage() {
  const { actions, updateAction, deleteAction } = useData()
  const [form, setForm] = useState<{ open: boolean; action: Action | null }>({
    open: false,
    action: null,
  })
  const [deleting, setDeleting] = useState<Action | null>(null)

  const handlers = {
    actions,
    onStatusChange: (id: string, status: ActionStatus) => updateAction(id, { status }),
    onEdit: (action: Action) => setForm({ open: true, action }),
    onDelete: (action: Action) => setDeleting(action),
  }

  return (
    <>
      <PageHeader
        title="Actions"
        description="Who is doing what, and by when."
        action={
          <Button
            className="inline-flex items-center gap-2"
            onClick={() => setForm({ open: true, action: null })}
          >
            <span aria-hidden="true">+</span>
            New action
          </Button>
        }
      />

      <ActionsBoard {...handlers} />
      <ActionsTabs {...handlers} />

      <ActionFormDialog
        open={form.open}
        action={form.action}
        onClose={() => setForm((current) => ({ ...current, open: false }))}
      />
      <ConfirmDialog
        open={deleting !== null}
        title="Delete this action?"
        message={`"${deleting?.title ?? ''}" will be removed. This can't be undone.`}
        confirmLabel="Delete"
        onConfirm={() => {
          if (deleting) deleteAction(deleting.id)
          setDeleting(null)
        }}
        onCancel={() => setDeleting(null)}
      />
    </>
  )
}
