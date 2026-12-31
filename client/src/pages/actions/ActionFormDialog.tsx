import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '@/components/Button'
import { Dialog } from '@/components/Dialog'
import { Field } from '@/components/Field'
import { FIELD_CLASSES } from '@/components/fieldStyles'
import { useData } from '@/data/data-context'
import type { Action, ActionInput, ActionStatus } from '@/data/types'
import { ACTION_STATUSES, STATUS_TITLES } from '@/lib/labels'

interface ActionFormDialogProps {
  open: boolean
  /** The action being edited, or null to add a new one. */
  action: Action | null
  onClose: () => void
}

// Add or edit an action. Only the title is required; a new action starts in
// Tasks with no owner and no due date (both optional, by the user's choice).
export function ActionFormDialog({ open, action, onClose }: ActionFormDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title={action ? 'Edit action' : 'New action'}>
      <ActionForm action={action} onDone={onClose} />
    </Dialog>
  )
}

function ActionForm({ action, onDone }: { action: Action | null; onDone: () => void }) {
  const { people, projects, addAction, updateAction } = useData()
  const id = useId()
  const [title, setTitle] = useState(action?.title ?? '')
  const [status, setStatus] = useState<ActionStatus>(action?.status ?? 'task')
  const [ownerId, setOwnerId] = useState(action?.ownerId ?? '')
  const [dueDate, setDueDate] = useState(action?.dueDate ?? '')
  const [projectId, setProjectId] = useState(action?.projectId ?? '')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim()) return
    // Empty optional fields are saved as "not set" (undefined), not "".
    const input: ActionInput = {
      title: title.trim(),
      status,
      ownerId: ownerId || undefined,
      dueDate: dueDate || undefined,
      projectId: projectId || undefined,
    }
    if (action) updateAction(action.id, input)
    else addAction(input)
    onDone()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field label="What needs doing" htmlFor={`${id}-title`}>
        <input
          id={`${id}-title`}
          type="text"
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Book the hall for the retreat"
          className={FIELD_CLASSES}
        />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Owner" htmlFor={`${id}-owner`} hint="Optional">
          <select
            id={`${id}-owner`}
            value={ownerId}
            onChange={(event) => setOwnerId(event.target.value)}
            className={FIELD_CLASSES}
          >
            <option value="">Unassigned</option>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Due date" htmlFor={`${id}-due`} hint="Optional">
          <input
            id={`${id}-due`}
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className={FIELD_CLASSES}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Status" htmlFor={`${id}-status`}>
          <select
            id={`${id}-status`}
            value={status}
            onChange={(event) => setStatus(event.target.value as ActionStatus)}
            className={FIELD_CLASSES}
          >
            {ACTION_STATUSES.map((option) => (
              <option key={option} value={option}>
                {STATUS_TITLES[option]}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Project" htmlFor={`${id}-project`} hint="Optional">
          <select
            id={`${id}-project`}
            value={projectId}
            onChange={(event) => setProjectId(event.target.value)}
            className={FIELD_CLASSES}
          >
            <option value="">None</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="flex flex-wrap justify-end gap-3 pt-1">
        <button
          type="button"
          onClick={onDone}
          className="cursor-pointer rounded-xl px-5 py-2 text-base font-semibold text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Cancel
        </button>
        <Button type="submit">{action ? 'Save changes' : 'Add action'}</Button>
      </div>
    </form>
  )
}
