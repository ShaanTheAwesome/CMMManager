import { format, parseISO } from 'date-fns'
import { useLayoutEffect, useRef } from 'react'
import type { Milestone } from '@/data/types'
import { milestoneLabel } from '@/lib/dates'
import { layoutGantt } from '@/lib/gantt'
import type { GanttScale } from '@/lib/gantt'

interface GanttChartProps {
  milestones: Milestone[]
  scale: GanttScale
  onEdit: (milestone: Milestone) => void
  onToggleDone: (milestone: Milestone) => void
}

// Phones get a narrower names column so there's room left for the bars.
const NAMES = 'sticky left-0 z-10 w-(--names) shrink-0 border-r border-line bg-paper-raised'

// The timeline: one row per milestone. It slides sideways inside its own box
// while the names stay fixed on the left, like a frozen column in Excel. The
// same chart is used on desktop and phone.
export function GanttChart({ milestones, scale, onEdit, onToggleDone }: GanttChartProps) {
  const box = useRef<HTMLDivElement>(null)
  const names = useRef<HTMLDivElement>(null)
  const { width, columns, todayLeft, bars } = layoutGantt(milestones, scale)

  // Open (and reopen, after switching weeks/months) with today in view, a
  // third of the way in.
  useLayoutEffect(() => {
    if (!box.current || !names.current) return
    const visible = box.current.clientWidth - names.current.offsetWidth
    box.current.scrollLeft = todayLeft - visible / 3
    // Only when the scale changes: editing a milestone shouldn't move the chart.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scale])

  return (
    <div
      ref={box}
      role="region"
      aria-label="Project timeline"
      tabIndex={0}
      className="overflow-x-auto overscroll-x-contain rounded-2xl border border-line bg-paper-raised [--names:8.5rem] focus-visible:outline-2 focus-visible:outline-ink md:[--names:15rem]"
    >
      {/* min-w-full: a short project still fills the box. */}
      <div className="relative min-w-full" style={{ width: `calc(var(--names) + ${width}px)` }}>
        {/* Column lines and today's line, behind the bars. */}
        <div aria-hidden="true" className="absolute inset-y-0 left-(--names)">
          {columns.map((column) => (
            <span
              key={column.key}
              className="absolute inset-y-0 border-r border-line"
              style={{ left: column.left, width: column.width }}
            />
          ))}
          <span className="absolute top-9 bottom-0 border-l-2 border-ink" style={{ left: todayLeft - 1 }} />
        </div>

        <div className="flex h-9 border-b border-line text-xs font-medium text-ink-muted">
          <div ref={names} className={`${NAMES} flex items-center px-3`}>
            Milestone
          </div>
          <div className="relative" style={{ width }}>
            {columns.map((column) => (
              <span
                key={column.key}
                className="absolute inset-y-0 flex items-center overflow-hidden px-2 whitespace-nowrap"
                style={{ left: column.left, width: column.width }}
              >
                {column.label}
              </span>
            ))}
          </div>
        </div>

        <ul className="divide-y divide-line">
          {bars.map(({ milestone, left, width: barWidth, lateWidth }) => {
            const status = milestoneLabel(milestone)
            const dates = `${format(parseISO(milestone.startDate), 'd MMM')} to ${format(parseISO(milestone.endDate), 'd MMM')}`
            return (
              <li key={milestone.id} className="flex min-h-14">
                <div className={`${NAMES} flex items-start gap-2 p-2 md:p-3`}>
                  <input
                    type="checkbox"
                    checked={milestone.done}
                    onChange={() => onToggleDone(milestone)}
                    aria-label={`"${milestone.title}" is done`}
                    className="mt-0.5 size-4 shrink-0 cursor-pointer accent-brand"
                  />
                  <button
                    type="button"
                    onClick={() => onEdit(milestone)}
                    aria-label={`Edit "${milestone.title}"`}
                    className="min-w-0 cursor-pointer text-left hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <span className="block text-[13px] leading-tight font-medium break-words md:text-sm">
                      {milestone.title}
                    </span>
                    <span
                      className={`mt-0.5 block text-xs ${status.late ? 'font-medium text-danger' : 'text-ink-muted'}`}
                    >
                      {status.text}
                    </span>
                  </button>
                </div>

                <div className="relative" style={{ width }}>
                  <button
                    type="button"
                    tabIndex={-1} // the name does the same thing for keyboard users
                    aria-hidden="true"
                    title={`${milestone.title}: ${dates}`}
                    onClick={() => onEdit(milestone)}
                    className={`absolute top-1/2 h-6 -translate-y-1/2 cursor-pointer rounded-md ${
                      milestone.done ? 'bg-ink-muted' : 'bg-brand'
                    } ${lateWidth > 0 ? 'rounded-r-none' : ''}`}
                    style={{ left, width: barWidth }}
                  />
                  {lateWidth > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 h-6 -translate-y-1/2 rounded-r-md bg-danger-fill"
                      style={{ left: left + barWidth, width: lateWidth }}
                    />
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
