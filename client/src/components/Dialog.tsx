import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'

interface DialogProps {
  open: boolean
  onClose: () => void
  title: string
  /** False for a question that must be answered: Escape and outside clicks do nothing. */
  dismissible?: boolean
  children: ReactNode
}

// A pop-up window built on the browser's own <dialog> element, which already
// handles the hard parts: focus is kept inside, Escape closes it, and the page
// behind is dimmed and can't be clicked. The children are only rendered while
// open, so a form inside starts fresh every time.
export function Dialog({
  open,
  onClose,
  title,
  dismissible = true,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        if (!dismissible) event.preventDefault()
      }}
      onClose={() => {
        // Browsers let a second Escape through regardless, so open it again.
        if (open && !dismissible) ref.current?.showModal()
        else onClose()
      }}
      // A click on the dimmed backdrop lands on the <dialog> itself.
      onClick={(event) => {
        if (dismissible && event.target === ref.current) onClose()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-line bg-paper-raised p-0 text-ink backdrop:bg-black/50"
    >
      {open && (
        <div className="max-h-[85dvh] overflow-y-auto p-5">
          <h2 id={titleId} className="mb-4 font-display text-2xl font-semibold">
            {title}
          </h2>
          {children}
        </div>
      )}
    </dialog>
  )
}
