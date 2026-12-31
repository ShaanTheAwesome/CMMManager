// Chip colours, shared by <Chip> and the action status menu.
export type Tone = 'neutral' | 'brand' | 'danger' | 'ink'

export const TONE_CLASSES: Record<Tone, string> = {
  neutral: 'bg-line/60 text-ink-muted',
  brand: 'bg-brand-soft text-brand-deep',
  danger: 'bg-danger-soft text-danger',
  ink: 'bg-ink text-paper-raised',
}
