import { eachDayOfInterval, endOfMonth, endOfWeek, format, parseISO, startOfMonth, startOfWeek } from 'date-fns'
import type { Meeting } from '@/data/types'

export type CalendarView = 'month' | 'week'

/** Weeks start on Sunday (the user's choice). */
export const WEEK_OPTIONS = { weekStartsOn: 0 } as const

/** Every day shown in the month grid, including the greyed days of the
 *  neighbouring months that fill out the first and last weeks. */
export function getMonthDays(cursor: Date): Date[] {
  return eachDayOfInterval({
    start: startOfWeek(startOfMonth(cursor), WEEK_OPTIONS),
    end: endOfWeek(endOfMonth(cursor), WEEK_OPTIONS),
  })
}

/** The seven days (Sunday to Saturday) of the week containing `cursor`. */
export function getWeekDays(cursor: Date): Date[] {
  return eachDayOfInterval({
    start: startOfWeek(cursor, WEEK_OPTIONS),
    end: endOfWeek(cursor, WEEK_OPTIONS),
  })
}

/** A stable per-day key, e.g. "2026-12-30". */
export function dayKey(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

/** Meetings bucketed by the day they start, earliest first within each day. */
export function groupMeetingsByDay(meetings: Meeting[]): Map<string, Meeting[]> {
  const byDay = new Map<string, Meeting[]>()
  const sorted = [...meetings].sort((a, b) => a.startsAt.localeCompare(b.startsAt))
  for (const meeting of sorted) {
    const key = dayKey(parseISO(meeting.startsAt))
    byDay.set(key, [...(byDay.get(key) ?? []), meeting])
  }
  return byDay
}

/** Month on a desktop-sized screen, week on a phone (easier to read there). */
export function defaultCalendarView(): CalendarView {
  const wide = typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches
  return wide ? 'month' : 'week'
}
