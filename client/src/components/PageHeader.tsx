import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  /** Optional control in the top-right, e.g. a "New meeting" button. */
  action?: ReactNode
}

// Title block shown at the top of every page.
export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <header className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="font-display text-3xl font-semibold break-words md:text-4xl">{title}</h1>
        {description && <p className="text-ink-muted">{description}</p>}
      </div>
      {action}
    </header>
  )
}
