import { addMonths, addWeeks, formatISO, parseISO } from 'date-fns'
import { parseMeetingText } from '@/lib/agendaText'
import type { AgendaItem, Meeting, NewMeetingInput } from './types'

/** How many meetings a repeating meeting creates. */
export const REPEAT_COUNTS = { weekly: 8, monthly: 6 } as const

/**
 * Turns the "New meeting" form into meetings and agenda items.
 *
 * A repeating meeting becomes several separate meetings (so each one can have
 * its own agenda). The agenda bullets go on the first one only, because the
 * agenda is different every time; the description is copied to all of them.
 * New agenda items start as a medium-priority "update".
 */
export function createMeetings(
  input: NewMeetingInput,
  newId: (kind: 'meeting' | 'agenda') => string,
  userId: string,
  today: string,
): { meetings: Meeting[]; agendaItems: AgendaItem[] } {
  const { description, agenda } = parseMeetingText(input.text)
  const start = parseISO(input.startsAt)
  const count = input.repeat === 'none' ? 1 : REPEAT_COUNTS[input.repeat]

  const meetings: Meeting[] = Array.from({ length: count }, (_, i) => ({
    id: newId('meeting'),
    title: input.title,
    startsAt: formatISO(input.repeat === 'monthly' ? addMonths(start, i) : addWeeks(start, i)),
    location: input.location,
    description: description || undefined,
  }))

  const agendaItems: AgendaItem[] = agenda.map((title) => ({
    id: newId('agenda'),
    meetingId: meetings[0].id,
    title,
    type: 'update',
    priority: 'medium',
    raisedById: userId,
    createdAt: today,
  }))

  return { meetings, agendaItems }
}
