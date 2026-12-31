import { format, formatISO, parse } from 'date-fns'
import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '@/components/Button'
import { BulletTextarea } from '@/components/BulletTextarea'
import { Dialog } from '@/components/Dialog'
import { Field } from '@/components/Field'
import { FIELD_CLASSES } from '@/components/fieldStyles'
import { useData } from '@/data/data-context'
import { REPEAT_COUNTS } from '@/data/createMeetings'
import type { Meeting, RepeatOption } from '@/data/types'
import { BULLET } from '@/lib/agendaText'

interface MeetingFormDialogProps {
  open: boolean
  /** The date the form starts with. */
  defaultDate: Date
  onClose: () => void
  onCreated: (meeting: Meeting) => void
}

// The "New meeting" pop-up. Kept to one short screen on purpose.
export function MeetingFormDialog({ open, defaultDate, onClose, onCreated }: MeetingFormDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title="New meeting">
      <MeetingForm defaultDate={defaultDate} onCancel={onClose} onCreated={onCreated} />
    </Dialog>
  )
}

const REPEAT_HINTS: Record<RepeatOption, string | undefined> = {
  none: undefined,
  weekly: `Creates the next ${REPEAT_COUNTS.weekly} weekly meetings. The agenda goes on the first one.`,
  monthly: `Creates the next ${REPEAT_COUNTS.monthly} monthly meetings. The agenda goes on the first one.`,
}

function MeetingForm({
  defaultDate,
  onCancel,
  onCreated,
}: {
  defaultDate: Date
  onCancel: () => void
  onCreated: (meeting: Meeting) => void
}) {
  const { addMeeting } = useData()
  const id = useId()
  const [title, setTitle] = useState('')
  const [date, setDate] = useState(() => format(defaultDate, 'yyyy-MM-dd'))
  const [time, setTime] = useState('19:00')
  const [location, setLocation] = useState('')
  const [repeat, setRepeat] = useState<RepeatOption>('none')
  const [text, setText] = useState(BULLET)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim()) return
    const startsAt = formatISO(parse(`${date} ${time}`, 'yyyy-MM-dd HH:mm', new Date()))
    const [first] = addMeeting({ title: title.trim(), startsAt, location: location.trim(), repeat, text })
    onCreated(first)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field label="Title" htmlFor={`${id}-title`}>
        <input
          id={`${id}-title`}
          type="text"
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Weekly committee meeting"
          className={FIELD_CLASSES}
        />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Date" htmlFor={`${id}-date`}>
          <input
            id={`${id}-date`}
            type="date"
            required
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className={FIELD_CLASSES}
          />
        </Field>
        <Field label="Start time" htmlFor={`${id}-time`}>
          <input
            id={`${id}-time`}
            type="time"
            required
            value={time}
            onChange={(event) => setTime(event.target.value)}
            className={FIELD_CLASSES}
          />
        </Field>
      </div>

      <Field label="Where" htmlFor={`${id}-location`} hint="A place, or paste an online meeting link.">
        <input
          id={`${id}-location`}
          type="text"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          className={FIELD_CLASSES}
        />
      </Field>

      <Field label="Repeats" htmlFor={`${id}-repeat`} hint={REPEAT_HINTS[repeat]}>
        <select
          id={`${id}-repeat`}
          value={repeat}
          onChange={(event) => setRepeat(event.target.value as RepeatOption)}
          className={FIELD_CLASSES}
        >
          <option value="none">Does not repeat</option>
          <option value="weekly">Every week</option>
          <option value="monthly">Every month</option>
        </select>
      </Field>

      <Field
        label="Description and agenda"
        htmlFor={`${id}-text`}
        hint="One bullet per agenda item; press Enter for the next bullet. Lines without a bullet are kept as the description."
      >
        <BulletTextarea id={`${id}-text`} value={text} onChange={setText} />
      </Field>

      <div className="flex flex-wrap justify-end gap-3 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer rounded-xl px-5 py-2 text-base font-semibold text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Cancel
        </button>
        <Button type="submit">Create meeting</Button>
      </div>
    </form>
  )
}
