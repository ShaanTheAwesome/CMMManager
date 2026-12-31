import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface SectionProps {
  title: string
  linkTo?: string
  linkLabel?: string
  className?: string
  children: ReactNode
}

// A titled card, with an optional "see more" link in the corner.
export function Section({ title, linkTo, linkLabel, className = '', children }: SectionProps) {
  return (
    <section className={`rounded-2xl border border-line bg-paper-raised p-5 ${className}`}>
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        {linkTo && linkLabel && (
          <Link
            to={linkTo}
            className="flex shrink-0 items-center gap-0.5 text-sm font-medium text-brand-deep hover:underline"
          >
            {linkLabel}
            <ChevronRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}
