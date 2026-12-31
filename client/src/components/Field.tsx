import type { ReactNode } from 'react'

interface FieldProps {
  label: string
  /** The id of the input inside, so clicking the label focuses it. */
  htmlFor: string
  hint?: string
  children: ReactNode
}

// A form row: label on top, the input, and an optional hint underneath.
export function Field({ label, htmlFor, hint, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-ink-muted">{hint}</p>}
    </div>
  )
}
