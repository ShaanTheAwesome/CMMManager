import { Chip } from '@/components/Chip'
import { Section } from '@/components/Section'
import { useData } from '@/data/data-context'
import { getPerson, getRecentAgendaItems } from '@/data/selectors'
import { daysAgo } from '@/lib/dates'
import { AGENDA_TYPE_LABELS, PRIORITY_LABELS } from '@/lib/labels'

const SHOWN = 4

// The latest items people have added to agendas, so nothing is a surprise
// when the meeting starts.
export function RecentAgenda({ className }: { className?: string }) {
  const data = useData()
  const items = getRecentAgendaItems(data, SHOWN)

  return (
    <Section title="Recent agenda items" linkTo="/meetings" linkLabel="All meetings" className={className}>
      <ul className="divide-y divide-line">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
          >
            <div className="min-w-0">
              <p className="font-medium">{item.title}</p>
              <p className="mt-0.5 text-sm text-ink-muted">
                Raised by {getPerson(data, item.raisedById)?.name ?? 'someone'} · {daysAgo(item.createdAt)}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Chip tone={item.type === 'decision' ? 'brand' : 'neutral'}>
                {AGENDA_TYPE_LABELS[item.type]}
              </Chip>
              {item.priority === 'high' && <Chip tone="danger">{PRIORITY_LABELS.high}</Chip>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
