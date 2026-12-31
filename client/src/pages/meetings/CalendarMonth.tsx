import { format, isSameDay, isSameMonth, isToday, parseISO } from 'date-fns'
import type { Meeting } from '@/data/types'
import { dayKey, getMonthDays, getWeekDays } from '@/lib/calendar'
import { plural } from '@/lib/text'

interface CalendarMonthProps {
  /** Any date inside the month to show. */
  cursor: Date
  selected: Date
  meetingsByDay: Map<string, Meeting[]>
  onSelect: (day: Date) => void
}

// A month grid. Each day is a button: tapping it selects the day. Phones show
// a dot per meeting (there's no room for text); desktop shows meeting titles.
export function CalendarMonth({ cursor, selected, meetingsByDay, onSelect }: CalendarMonthProps) {
  const days = getMonthDays(cursor)
  const weekdayNames = getWeekDays(cursor).map((day) => format(day, 'EEE'))

  return (
    // The grid's 1px gaps show this wrapper's background, drawing the cell borders.
    <div className="overflow-hidden rounded-2xl border border-line bg-line">
      <div className="grid grid-cols-7 gap-px">
        {weekdayNames.map((name) => (
          <div key={name} className="bg-paper px-1 py-2 text-center text-xs font-medium text-ink-muted">
            {name}
          </div>
        ))}

        {days.map((day) => {
          const meetings = meetingsByDay.get(dayKey(day)) ?? []
          const inMonth = isSameMonth(day, cursor)
          const isSelected = isSameDay(day, selected)
          const label = `${format(day, 'EEEE d MMMM')}${
            meetings.length > 0 ? `, ${plural(meetings.length, 'meeting')}` : ''
          }`

          return (
            <button
              key={dayKey(day)}
              type="button"
              aria-label={label}
              aria-pressed={isSelected}
              onClick={() => onSelect(day)}
              className={`flex min-h-14 cursor-pointer flex-col items-center gap-1 p-1.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink md:min-h-24 md:items-stretch ${
                inMonth ? 'bg-paper-raised' : 'bg-paper text-ink-muted'
              } ${isSelected ? 'ring-2 ring-brand ring-inset' : ''}`}
            >
              <span
                className={`flex size-7 items-center justify-center self-center rounded-full text-sm md:self-start ${
                  isToday(day) ? 'bg-ink font-bold text-paper-raised' : ''
                }`}
              >
                {format(day, 'd')}
              </span>

              {meetings.length > 0 && (
                <span aria-hidden="true" className="flex gap-0.5 md:hidden">
                  {meetings.slice(0, 3).map((meeting) => (
                    <span key={meeting.id} className="size-1.5 rounded-full bg-brand" />
                  ))}
                </span>
              )}

              {meetings.length > 0 && (
                <ul aria-hidden="true" className="hidden flex-col gap-1 md:flex">
                  {meetings.slice(0, 2).map((meeting) => (
                    <li
                      key={meeting.id}
                      className="truncate rounded-md bg-brand-soft px-1.5 py-0.5 text-xs text-brand-deep"
                    >
                      {format(parseISO(meeting.startsAt), 'h:mma').toLowerCase()} {meeting.title}
                    </li>
                  ))}
                  {meetings.length > 2 && (
                    <li className="text-xs text-ink-muted">+{meetings.length - 2} more</li>
                  )}
                </ul>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
