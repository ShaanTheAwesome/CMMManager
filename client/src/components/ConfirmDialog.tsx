import { DANGER_BUTTON_CLASSES } from './buttonStyles'
import { Dialog } from './Dialog'

interface ConfirmDialogProps {
  open: boolean
  title: string
  message: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

// "Are you sure?" pop-up for destructive things like deleting. The confirm
// button is red (the palette reserves red for danger).
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onClose={onCancel} title={title}>
      <p className="text-ink-muted">{message}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer rounded-xl px-5 py-2 text-base font-semibold text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className={DANGER_BUTTON_CLASSES}
        >
          {confirmLabel}
        </button>
      </div>
    </Dialog>
  )
}
