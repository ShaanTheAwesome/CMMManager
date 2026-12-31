import { format, parseISO } from 'date-fns'
import { MapPin } from 'lucide-react'
import { Link } from 'react-router'
import type { Meeting } from '@/data/types'
import { plural } from '@/lib/text'

interface MeetingCardProps {
  meeting: Meeting
  agendaCount: number
  /** Time and title only, for the narrow columns of the desktop week view. */
  compact?: boolean
}

// A meeting as a tappable card that opens its detail page.
export function MeetingCard({ meeting, agendaCount, compact = false }: MeetingCardProps) {
  return (
    <Link
      to={`/meetings/${meeting.id}`}
      className="block rounded-xl border border-line bg-paper-raised p-3 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink"
    >
      <p className="text-xs font-medium text-brand-deep">
        {format(parseISO(meeting.startsAt), 'h:mm a')}
      </p>
      <p className="mt-0.5 font-medium break-words">{meeting.title}</p>
      {!compact && (
        <>
          {meeting.location && (
            <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-muted">
              <MapPin size={14} aria-hidden="true" />
              {meeting.location}
            </p>
          )}
          <p className="mt-1 text-sm text-ink-muted">{plural(agendaCount, 'agenda item')}</p>
        </>
      )}
    </Link>
  )
}
