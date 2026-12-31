import { format, isToday } from 'date-fns'
import type { Meeting } from '@/data/types'
import { dayKey } from '@/lib/calendar'
import { MeetingCard } from './MeetingCard'

interface CalendarWeekProps {
  /** The seven days to show, Sunday to Saturday. */
  days: Date[]
  meetingsByDay: Map<string, Meeting[]>
  agendaCounts: Map<string, number>
}

// One week. On a phone the days stack as a vertical list (far easier to read
// than a squeezed grid); on desktop they become seven side-by-side columns.
export function CalendarWeek({ days, meetingsByDay, agendaCounts }: CalendarWeekProps) {
  return (
    <ul className="grid gap-3 md:grid-cols-7 md:gap-px md:overflow-hidden md:rounded-2xl md:border md:border-line md:bg-line">
      {days.map((day) => {
        const meetings = meetingsByDay.get(dayKey(day)) ?? []
        return (
          <li
            key={dayKey(day)}
            className="rounded-2xl border border-line bg-paper-raised p-3 md:min-h-48 md:rounded-none md:border-0"
          >
            <h3 className="flex items-center gap-2">
              <span
                className={`flex size-8 items-center justify-center rounded-full font-display text-base font-semibold ${
                  isToday(day) ? 'bg-ink text-paper-raised' : ''
                }`}
              >
                {format(day, 'd')}
              </span>
              <span className="text-sm font-medium text-ink-muted">{format(day, 'EEEE')}</span>
            </h3>

            {meetings.length === 0 ? (
              <p className="mt-1 text-sm text-ink-muted md:hidden">No meetings</p>
            ) : (
              <ul className="mt-2 flex flex-col gap-2">
                {meetings.map((meeting) => (
                  <li key={meeting.id}>
                    <MeetingCard meeting={meeting} agendaCount={agendaCounts.get(meeting.id) ?? 0} />
                  </li>
                ))}
              </ul>
            )}
          </li>
        )
      })}
    </ul>
  )
}
