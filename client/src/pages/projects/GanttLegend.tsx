const ITEMS = [
  { label: 'To do', className: 'h-3 w-5 rounded-sm bg-brand' },
  { label: 'Late', className: 'h-3 w-5 rounded-sm bg-danger-fill' },
  { label: 'Done', className: 'h-3 w-5 rounded-sm bg-ink-muted' },
  { label: 'Today', className: 'h-4 border-l-2 border-ink' },
]

// What the colours on the timeline mean.
export function GanttLegend() {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
      {ITEMS.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5">
          <span aria-hidden="true" className={item.className} />
          {item.label}
        </li>
      ))}
    </ul>
  )
}
