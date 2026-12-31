import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { Dialog } from '@/components/Dialog'
import { Field } from '@/components/Field'
import { FormActions } from '@/components/FormActions'
import { FIELD_CLASSES } from '@/components/fieldStyles'
import type { Milestone, MilestoneInput } from '@/data/types'

interface MilestoneFormDialogProps {
  open: boolean
  /** The milestone being edited, or null to add a new one. */
  milestone: Milestone | null
  onClose: () => void
  onSave: (input: MilestoneInput) => void
  onDelete: (milestone: Milestone) => void
}

// Add, edit or delete a milestone.
export function MilestoneFormDialog({
  open,
  milestone,
  onClose,
  onSave,
  onDelete,
}: MilestoneFormDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title={milestone ? 'Edit milestone' : 'New milestone'}>
      <MilestoneForm milestone={milestone} onCancel={onClose} onSave={onSave} onDelete={onDelete} />
    </Dialog>
  )
}

function MilestoneForm({
  milestone,
  onCancel,
  onSave,
  onDelete,
}: {
  milestone: Milestone | null
  onCancel: () => void
  onSave: (input: MilestoneInput) => void
  onDelete: (milestone: Milestone) => void
}) {
  const id = useId()
  const [title, setTitle] = useState(milestone?.title ?? '')
  const [startDate, setStartDate] = useState(milestone?.startDate ?? '')
  const [endDate, setEndDate] = useState(milestone?.endDate ?? '')
  const [done, setDone] = useState(milestone?.done ?? false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim()) return
    onSave({ title: title.trim(), startDate, endDate, done })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field label="Milestone" htmlFor={`${id}-title`}>
        <input
          id={`${id}-title`}
          type="text"
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Flyers printed"
          className={FIELD_CLASSES}
        />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Starts" htmlFor={`${id}-start`}>
          <input
            id={`${id}-start`}
            type="date"
            required
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            className={FIELD_CLASSES}
          />
        </Field>
        <Field label="Ends" htmlFor={`${id}-end`}>
          {/* `min` makes the browser refuse an end date before the start. */}
          <input
            id={`${id}-end`}
            type="date"
            required
            min={startDate}
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
            className={FIELD_CLASSES}
          />
        </Field>
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          checked={done}
          onChange={(event) => setDone(event.target.checked)}
          className="size-4 cursor-pointer accent-brand"
        />
        Done
      </label>

      <FormActions
        submitLabel={milestone ? 'Save changes' : 'Add milestone'}
        onCancel={onCancel}
        extra={
          milestone && (
            <button
              type="button"
              onClick={() => onDelete(milestone)}
              className="cursor-pointer text-sm font-semibold text-danger hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Delete
            </button>
          )
        }
      />
    </form>
  )
}
