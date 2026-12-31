import { differenceInCalendarDays, format, parseISO, startOfToday } from 'date-fns'
import type { Milestone } from '@/data/types'
import { plural } from './text'

export function greeting(now = new Date()): string {
  const hour = now.getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export function todayLabel(now = new Date()): string {
  return format(now, 'EEEE d MMMM')
}

/** "Overdue by 2 days", "Due tomorrow", "Due Friday", "Due 14 Jan". */
export function dueLabel(dueDate: string): { text: string; overdue: boolean } {
  const due = parseISO(dueDate)
  const days = differenceInCalendarDays(due, startOfToday())
  if (days < 0) return { text: `Overdue by ${plural(-days, 'day')}`, overdue: true }
  if (days === 0) return { text: 'Due today', overdue: false }
  if (days === 1) return { text: 'Due tomorrow', overdue: false }
  if (days < 7) return { text: `Due ${format(due, 'EEEE')}`, overdue: false }
  return { text: `Due ${format(due, 'd MMM')}`, overdue: false }
}

/**
 * The due-date line for an action. An action with no date says so. Only
 * `active` actions (Tasks, Ongoing) can be overdue; finished or rejected ones
 * just show the date.
 */
export function actionDueLabel(
  dueDate: string | undefined,
  active: boolean,
): { text: string; overdue: boolean } {
  if (!dueDate) return { text: 'No due date', overdue: false }
  if (!active) return { text: `Due ${format(parseISO(dueDate), 'd MMM')}`, overdue: false }
  return dueLabel(dueDate)
}

/** "Done", "3 days late", or when it's due. A finished milestone is never late. */
export function milestoneLabel(milestone: Milestone): { text: string; late: boolean } {
  if (milestone.done) return { text: 'Done', late: false }
  const daysLate = differenceInCalendarDays(startOfToday(), parseISO(milestone.endDate))
  if (daysLate > 0) return { text: `${plural(daysLate, 'day')} late`, late: true }
  return { text: dueLabel(milestone.endDate).text, late: false }
}

/** "today", "yesterday", "3 days ago" for a plain date. */
export function daysAgo(date: string): string {
  const days = differenceInCalendarDays(startOfToday(), parseISO(date))
  if (days <= 0) return 'today'
  if (days === 1) return 'yesterday'
  return `${days} days ago`
}
