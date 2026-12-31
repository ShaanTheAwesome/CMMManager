import { format, parseISO } from 'date-fns'
import { ArrowLeft, CalendarDays, MapPin } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { ActionList } from '@/components/ActionList'
import { Chip } from '@/components/Chip'
import { PageHeader } from '@/components/PageHeader'
import { Section } from '@/components/Section'
import { useData } from '@/data/data-context'
import { getActionsForMeeting, getAgendaItems, getMeeting, getPerson } from '@/data/selectors'
import { AGENDA_TYPE_LABELS, PRIORITY_LABELS } from '@/lib/labels'
import { plural } from '@/lib/text'

const BACK_LINK =
  'mb-4 inline-flex items-center gap-1 text-sm font-medium text-brand-deep hover:underline'

// One meeting: when and where, the agenda to read beforehand, and the actions
// that came out of it.
export default function MeetingDetailPage() {
  const data = useData()
  const { meetingId } = useParams()
  const meeting = meetingId ? getMeeting(data, meetingId) : undefined

  if (!meeting) {
    return (
      <>
        <Link to="/meetings" className={BACK_LINK}>
          <ArrowLeft size={16} aria-hidden="true" />
          All meetings
        </Link>
        <PageHeader title="Meeting not found" description="It may have been removed, or the link is wrong." />
      </>
    )
  }

  const items = getAgendaItems(data, meeting.id)
  const actions = getActionsForMeeting(data, meeting.id)

  return (
    <>
      <Link to="/meetings" className={BACK_LINK}>
        <ArrowLeft size={16} aria-hidden="true" />
        All meetings
      </Link>
      <PageHeader title={meeting.title} />

      {/* Phone: details, agenda, actions in that order. Desktop (lg): the
          agenda takes the wide left column; details and actions sit right. */}
      <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
        <Section title="Details" className="lg:col-start-3 lg:row-start-1">
          <p className="flex items-center gap-2 text-sm">
            <CalendarDays size={16} aria-hidden="true" className="shrink-0 text-ink-muted" />
            {format(parseISO(meeting.startsAt), 'EEEE d MMMM yyyy, h:mm a')}
          </p>
          {meeting.location && (
            <p className="mt-2 flex items-center gap-2 text-sm">
              <MapPin size={16} aria-hidden="true" className="shrink-0 text-ink-muted" />
              <span className="min-w-0 break-words">{meeting.location}</span>
            </p>
          )}
          {meeting.description && (
            <p className="mt-4 text-sm whitespace-pre-line text-ink-muted">{meeting.description}</p>
          )}
        </Section>

        <Section
          title={items.length > 0 ? `Agenda (${plural(items.length, 'item')})` : 'Agenda'}
          className="lg:col-span-2 lg:row-span-2 lg:row-start-1"
        >
          {items.length === 0 ? (
            <p className="text-ink-muted">No agenda has been added yet.</p>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium">{item.title}</p>
                    <p className="mt-0.5 text-sm text-ink-muted">
                      Raised by {getPerson(data, item.raisedById)?.name ?? 'someone'}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Chip tone={item.type === 'decision' ? 'brand' : 'neutral'}>
                      {AGENDA_TYPE_LABELS[item.type]}
                    </Chip>
                    <Chip tone={item.priority === 'high' ? 'danger' : 'neutral'}>
                      {PRIORITY_LABELS[item.priority]}
                    </Chip>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <Section title="Actions from this meeting" className="lg:col-start-3 lg:row-start-2">
          <ActionList actions={actions} />
        </Section>
      </div>
    </>
  )
}
