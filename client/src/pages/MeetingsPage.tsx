import { addMonths, addWeeks, format, isSameMonth, isSameWeek, startOfToday } from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '@/components/Button'
import { PageHeader } from '@/components/PageHeader'
import { Section } from '@/components/Section'
import { SegmentedToggle } from '@/components/SegmentedToggle'
import { useData } from '@/data/data-context'
import {
  WEEK_OPTIONS,
  dayKey,
  defaultCalendarView,
  getWeekDays,
  groupMeetingsByDay,
} from '@/lib/calendar'
import type { CalendarView } from '@/lib/calendar'
import { CalendarMonth } from './meetings/CalendarMonth'
import { CalendarWeek } from './meetings/CalendarWeek'
import { MeetingCard } from './meetings/MeetingCard'
import { MeetingFormDialog } from './meetings/MeetingFormDialog'

const VIEWS: { value: CalendarView; label: string }[] = [
  { value: 'month', label: 'Month' },
  { value: 'week', label: 'Week' },
]

const NAV_BUTTON =
  'cursor-pointer rounded-lg p-2 text-ink-muted hover:bg-paper-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-ink'

export default function MeetingsPage() {
  const { meetings, agendaItems } = useData()
  const navigate = useNavigate()

  const [view, setView] = useState<CalendarView>(defaultCalendarView)
  // `cursor` decides which month/week is on screen; `selected` is the day
  // highlighted in the month view.
  const [cursor, setCursor] = useState(startOfToday)
  const [selected, setSelected] = useState(startOfToday)
  const [formOpen, setFormOpen] = useState(false)

  const meetingsByDay = useMemo(() => groupMeetingsByDay(meetings), [meetings])
  const agendaCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const item of agendaItems) counts.set(item.meetingId, (counts.get(item.meetingId) ?? 0) + 1)
    return counts
  }, [agendaItems])

  const weekDays = getWeekDays(cursor)
  const label =
    view === 'month'
      ? format(cursor, 'MMMM yyyy')
      : `${format(weekDays[0], 'd MMM')} – ${format(weekDays[6], 'd MMM yyyy')}`
  const unit = view === 'month' ? 'month' : 'week'

  const selectedMeetings = meetingsByDay.get(dayKey(selected)) ?? []
  // A new meeting starts on the day you're looking at.
  const defaultDate =
    view === 'month' ? selected : isSameWeek(selected, cursor, WEEK_OPTIONS) ? selected : cursor

  function move(direction: 1 | -1) {
    setCursor((current) => (view === 'month' ? addMonths(current, direction) : addWeeks(current, direction)))
  }

  function goToToday() {
    const today = startOfToday()
    setCursor(today)
    setSelected(today)
  }

  function selectDay(day: Date) {
    setSelected(day)
    if (!isSameMonth(day, cursor)) setCursor(day)
  }

  return (
    <>
      <PageHeader
        title="Meetings"
        description="Agendas to read before each meeting."
        action={
          <Button className="inline-flex items-center gap-2" onClick={() => setFormOpen(true)}>
            <span aria-hidden="true">+</span>
            New meeting
          </Button>
        }
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1">
          <button type="button" aria-label={`Previous ${unit}`} onClick={() => move(-1)} className={NAV_BUTTON}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" aria-label={`Next ${unit}`} onClick={() => move(1)} className={NAV_BUTTON}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
          <h2 className="ml-1 font-display text-xl font-semibold md:text-2xl">{label}</h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goToToday}
            className="cursor-pointer text-sm font-medium text-brand-deep hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Today
          </button>
          <SegmentedToggle label="Calendar view" options={VIEWS} value={view} onChange={setView} />
        </div>
      </div>

      {view === 'month' ? (
        <>
          <CalendarMonth
            cursor={cursor}
            selected={selected}
            meetingsByDay={meetingsByDay}
            onSelect={selectDay}
          />
          <Section title={format(selected, 'EEEE d MMMM')} className="mt-6">
            {selectedMeetings.length === 0 ? (
              <p className="text-ink-muted">
                No meetings on this day.{' '}
                <button
                  type="button"
                  onClick={() => setFormOpen(true)}
                  className="cursor-pointer font-medium text-brand-deep hover:underline"
                >
                  Add one
                </button>
              </p>
            ) : (
              <ul className="flex flex-col gap-3">
                {selectedMeetings.map((meeting) => (
                  <li key={meeting.id}>
                    <MeetingCard meeting={meeting} agendaCount={agendaCounts.get(meeting.id) ?? 0} />
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </>
      ) : (
        <CalendarWeek days={weekDays} meetingsByDay={meetingsByDay} agendaCounts={agendaCounts} />
      )}

      <MeetingFormDialog
        open={formOpen}
        defaultDate={defaultDate}
        onClose={() => setFormOpen(false)}
        onCreated={(meeting) => {
          setFormOpen(false)
          navigate(`/meetings/${meeting.id}`)
        }}
      />
    </>
  )
}
