import { Check, ChevronDown } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { TONE_CLASSES } from '@/components/chipStyles'
import type { ActionStatus } from '@/data/types'
import { ACTION_STATUSES, STATUS_LABELS, STATUS_TITLES, STATUS_TONES } from '@/lib/labels'
import { useDismiss } from '@/lib/useDismiss'

// The card's status chip, which opens a small "Move to" menu when tapped.
// This is how status changes on a phone, and the non-drag way on desktop.
export function StatusMenu({
  status,
  onChange,
}: {
  status: ActionStatus
  onChange: (status: ActionStatus) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])
  useDismiss(ref, open, close)

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Status: ${STATUS_LABELS[status]}. Change status`}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
          TONE_CLASSES[STATUS_TONES[status]]
        }`}
      >
        {STATUS_LABELS[status]}
        <ChevronDown size={14} aria-hidden="true" />
      </button>

      {open && (
        <div className="absolute left-0 z-20 mt-1 w-44 rounded-xl border border-line bg-paper-raised p-1 shadow-lg">
          <p className="px-3 pt-1.5 pb-1 text-xs font-medium text-ink-muted">Move to</p>
          <ul role="menu">
            {ACTION_STATUSES.map((option) => (
              <li key={option} role="none">
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={option === status}
                  onClick={() => {
                    setOpen(false)
                    if (option !== status) onChange(option)
                  }}
                  className="flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-paper focus-visible:outline-2 focus-visible:outline-ink"
                >
                  {STATUS_TITLES[option]}
                  {option === status && <Check size={16} aria-hidden="true" className="text-brand-deep" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
