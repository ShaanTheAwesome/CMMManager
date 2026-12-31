import type { Tone } from '@/components/chipStyles'
import type { ActionStatus, AgendaItemType, Priority } from '@/data/types'

// Display text for the data's internal values. Wording can change here
// without touching the data or the screens.

export const AGENDA_TYPE_LABELS: Record<AgendaItemType, string> = {
  update: 'Update',
  decision: 'Decision',
  fyi: 'For noting',
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: 'High priority',
  medium: 'Medium priority',
  low: 'Low priority',
}

/** The statuses in board order, left to right. */
export const ACTION_STATUSES: ActionStatus[] = ['task', 'ongoing', 'completed', 'rejected']

/** The statuses that still need doing (these can be overdue, and show on Home). */
export const ACTIVE_STATUSES: ActionStatus[] = ['task', 'ongoing']

/** Column / tab / menu names. */
export const STATUS_TITLES: Record<ActionStatus, string> = {
  task: 'Tasks',
  ongoing: 'Ongoing',
  completed: 'Completed',
  rejected: 'Rejected',
}

/** The label on a single card's status chip ("Task", not "Tasks"). */
export const STATUS_LABELS: Record<ActionStatus, string> = {
  task: 'Task',
  ongoing: 'Ongoing',
  completed: 'Completed',
  rejected: 'Rejected',
}

export const STATUS_TONES: Record<ActionStatus, Tone> = {
  task: 'neutral',
  ongoing: 'brand',
  completed: 'ink',
  rejected: 'neutral',
}
