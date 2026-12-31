import type { ReactNode } from 'react'
import { Button } from './Button'

interface FormActionsProps {
  submitLabel: string
  onCancel: () => void
  /** Something for the left-hand side, e.g. a Delete button. */
  extra?: ReactNode
}

// The Cancel / save row at the bottom of a form.
export function FormActions({ submitLabel, onCancel, extra }: FormActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      {extra}
      <button
        type="button"
        onClick={onCancel}
        className="ml-auto cursor-pointer rounded-xl px-5 py-2 text-base font-semibold text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Cancel
      </button>
      <Button type="submit">{submitLabel}</Button>
    </div>
  )
}
