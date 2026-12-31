import { format, parseISO } from 'date-fns'
import { CalendarDays, MapPin } from 'lucide-react'
import { ButtonLink } from '@/components/ButtonLink'
import { Chip } from '@/components/Chip'
import { Section } from '@/components/Section'
import { useData } from '@/data/data-context'
import { getAgendaItems, getNextMeeting } from '@/data/selectors'
import { AGENDA_TYPE_LABELS } from '@/lib/labels'
import { plural } from '@/lib/text'

const PREVIEW = 3

// The next meeting, with a preview of its most important agenda items.
export function NextMeeting({ className }: { className?: string }) {
  const data = useData()
  const meeting = getNextMeeting(data)

  if (!meeting) {
    return (
      <Section title="Next meeting" className={className}>
        <p className="text-ink-muted">No meeting is scheduled yet.</p>
      </Section>
    )
  }

  const items = getAgendaItems(data, meeting.id)
  const decisions = items.filter((i) => i.type === 'decision').length

  return (
    <Section title="Next meeting" className={className}>
      <p className="font-display text-lg font-semibold">{meeting.title}</p>
      <p className="mt-1 flex items-center gap-2 text-sm text-ink-muted">
        <CalendarDays size={16} aria-hidden="true" />
        {format(parseISO(meeting.startsAt), 'EEEE d MMMM, h:mm a')}
      </p>
      {meeting.location && (
        <p className="mt-1 flex items-center gap-2 text-sm text-ink-muted">
          <MapPin size={16} aria-hidden="true" />
          {meeting.location}
        </p>
      )}

      <p className="mt-4 text-sm font-medium">
        {plural(items.length, 'agenda item')}
        {decisions > 0 && ` · ${plural(decisions, 'decision')} needed`}
      </p>
      <ul className="mt-2 flex flex-col gap-2">
        {items.slice(0, PREVIEW).map((item) => (
          <li key={item.id} className="flex items-start gap-2 text-sm">
            <Chip tone={item.type === 'decision' ? 'brand' : 'neutral'}>
              {AGENDA_TYPE_LABELS[item.type]}
            </Chip>
            <span className="min-w-0">{item.title}</span>
          </li>
        ))}
      </ul>

      <ButtonLink to={`/meetings/${meeting.id}`} className="mt-5 w-full">
        Read the agenda
      </ButtonLink>
    </Section>
  )
}
