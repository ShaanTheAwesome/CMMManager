import { useLayoutEffect, useRef } from 'react'
import type { KeyboardEvent } from 'react'
import { BULLET } from '@/lib/agendaText'
import { FIELD_CLASSES } from './fieldStyles'

interface BulletTextareaProps {
  id: string
  value: string
  onChange: (value: string) => void
  rows?: number
}

// A text box that behaves like a bulleted list: pressing Enter on a bullet
// line starts the next bullet, Enter on an empty bullet ends the list, and
// Backspace on an empty bullet removes it. Everything is still plain text.
export function BulletTextarea({ id, value, onChange, rows = 6 }: BulletTextareaProps) {
  const ref = useRef<HTMLTextAreaElement>(null)
  const caret = useRef<number | null>(null)

  // Setting a controlled textarea's value moves the cursor to the end. So we
  // remember where it should be, and put it there once React has re-rendered.
  useLayoutEffect(() => {
    if (caret.current !== null && ref.current) {
      ref.current.setSelectionRange(caret.current, caret.current)
      caret.current = null
    }
  }, [value])

  function edit(next: string, caretAt: number) {
    caret.current = caretAt
    onChange(next)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.nativeEvent.isComposing) return
    const { selectionStart, selectionEnd } = event.currentTarget
    const lineStart = selectionStart === 0 ? 0 : value.lastIndexOf('\n', selectionStart - 1) + 1
    const lineBeforeCaret = value.slice(lineStart, selectionStart)

    if (event.key === 'Enter' && !event.shiftKey && lineBeforeCaret.startsWith(BULLET)) {
      event.preventDefault()
      if (lineBeforeCaret === BULLET) {
        // Empty bullet: remove it, which ends the list.
        edit(value.slice(0, lineStart) + value.slice(selectionEnd), lineStart)
      } else {
        const insert = `\n${BULLET}`
        edit(
          value.slice(0, selectionStart) + insert + value.slice(selectionEnd),
          selectionStart + insert.length,
        )
      }
    } else if (
      event.key === 'Backspace' &&
      selectionStart === selectionEnd &&
      lineBeforeCaret === BULLET
    ) {
      // Empty bullet: remove it and the line break before it.
      event.preventDefault()
      const from = lineStart > 0 ? lineStart - 1 : 0
      edit(value.slice(0, from) + value.slice(selectionEnd), from)
    }
  }

  return (
    <textarea
      ref={ref}
      id={id}
      rows={rows}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={handleKeyDown}
      className={`${FIELD_CLASSES} resize-y`}
    />
  )
}
