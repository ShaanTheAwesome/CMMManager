import { Button } from '@/components/Button'
import { PageHeader } from '@/components/PageHeader'

// A small living style guide at /design (not in the navigation). It shows the
// palette and shared components in one place. Delete it whenever it stops
// being useful.
const SWATCHES = [
  { name: 'paper', className: 'bg-paper' },
  { name: 'paper-raised', className: 'bg-paper-raised' },
  { name: 'ink', className: 'bg-ink' },
  { name: 'ink-muted', className: 'bg-ink-muted' },
  { name: 'line', className: 'bg-line' },
  { name: 'brand', className: 'bg-brand' },
  { name: 'brand-deep', className: 'bg-brand-deep' },
  { name: 'brand-soft', className: 'bg-brand-soft' },
  { name: 'danger', className: 'bg-danger' },
  { name: 'danger-soft', className: 'bg-danger-soft' },
]

export default function DesignPage() {
  return (
    <>
      <PageHeader title="Design" description="Palette and shared components." />

      <section className="mb-6 rounded-2xl border border-line bg-paper-raised p-5">
        <h2 className="font-display text-xl font-semibold">Palette</h2>
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {SWATCHES.map((s) => (
            <li key={s.name} className="flex flex-col gap-1">
              <span className={`h-10 rounded-lg border border-line ${s.className}`} />
              <span className="text-xs text-ink-muted">{s.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-paper-raised p-5">
        <Button>Primary button</Button>
        <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand-deep">
          Decision
        </span>
        <span className="rounded-full bg-danger-soft px-3 py-1 text-xs font-medium text-danger">
          Overdue
        </span>
      </section>
    </>
  )
}
