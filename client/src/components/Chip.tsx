import type { ReactNode } from 'react'
import { TONE_CLASSES } from './chipStyles'
import type { Tone } from './chipStyles'

// Small rounded label, e.g. "Decision", "Ongoing", "High priority".
export function Chip({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${TONE_CLASSES[tone]}`}
    >
      {children}
    </span>
  )
}
