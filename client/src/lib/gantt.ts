import {
  addMonths,
  addWeeks,
  differenceInCalendarDays,
  endOfMonth,
  endOfWeek,
  format,
  max,
  min,
  parseISO,
  startOfMonth,
  startOfToday,
  startOfWeek,
} from 'date-fns'
import type { Milestone } from '@/data/types'
import { WEEK_OPTIONS } from './calendar'

export type GanttScale = 'weeks' | 'months'

/** How many pixels wide one day is drawn. */
const DAY_WIDTH: Record<GanttScale, number> = { weeks: 14, months: 4 }

export interface GanttBar {
  milestone: Milestone
  left: number
  width: number
  /** For a late milestone: how far past its end date today is. */
  lateWidth: number
}

export interface GanttLayout {
  width: number
  columns: { key: string; label: string; left: number; width: number }[]
  /** The middle of today. */
  todayLeft: number
  bars: GanttBar[]
}

/**
 * Works out where everything on the chart goes, in pixels. The chart runs
 * from the first start date to the last end date, always includes today, and
 * is widened to whole weeks or months.
 */
export function layoutGantt(milestones: Milestone[], scale: GanttScale): GanttLayout {
  const today = startOfToday()
  const day = DAY_WIDTH[scale]
  const first = min([today, ...milestones.map((m) => parseISO(m.startDate))])
  const last = max([today, ...milestones.map((m) => parseISO(m.endDate))])
  const weeks = scale === 'weeks'
  const start = weeks ? startOfWeek(first, WEEK_OPTIONS) : startOfMonth(first)
  const end = weeks ? endOfWeek(last, WEEK_OPTIONS) : endOfMonth(last)

  // Pixels from the chart's left edge to the start of a date.
  const x = (date: Date) => differenceInCalendarDays(date, start) * day

  const columns: GanttLayout['columns'] = []
  for (let i = 0; ; i++) {
    const from = weeks ? addWeeks(start, i) : addMonths(start, i)
    if (from > end) break
    const to = weeks ? addWeeks(start, i + 1) : addMonths(start, i + 1)
    columns.push({
      key: format(from, 'yyyy-MM-dd'),
      label: format(from, weeks ? 'd MMM' : 'MMM yyyy'),
      left: x(from),
      width: x(to) - x(from),
    })
  }

  return {
    width: (differenceInCalendarDays(end, start) + 1) * day,
    columns,
    todayLeft: x(today) + day / 2,
    bars: milestones.map((milestone) => {
      const barEnd = x(parseISO(milestone.endDate)) + day // the end date counts as a full day
      const left = x(parseISO(milestone.startDate))
      return {
        milestone,
        left,
        width: barEnd - left,
        lateWidth: milestone.done ? 0 : Math.max(0, x(today) + day - barEnd),
      }
    }),
  }
}
