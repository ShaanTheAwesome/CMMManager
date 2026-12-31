import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '@/components/Button'
import { Dialog } from '@/components/Dialog'
import { Field } from '@/components/Field'
import { FormActions } from '@/components/FormActions'
import { FIELD_CLASSES } from '@/components/fieldStyles'

interface NameDialogProps {
  open: boolean
  /** The current name, or null when the visitor hasn't given one yet. */
  name: string | null
  onSave: (name: string) => void
  onCancel: () => void
}

// Asks who is using the demo, in place of a real login. The first time it
// can't be skipped; opened again from "Change name", it can be cancelled.
export function NameDialog({ open, name, onSave, onCancel }: NameDialogProps) {
  const changing = name !== null

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      title={changing ? 'Change name' : 'Welcome'}
      dismissible={changing}
    >
      <NameForm name={name} onSave={onSave} onCancel={onCancel} />
    </Dialog>
  )
}

function NameForm({ name, onSave, onCancel }: Omit<NameDialogProps, 'open'>) {
  const id = useId()
  const [value, setValue] = useState(name ?? '')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (value.trim()) onSave(value.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field
        label="What's your name?"
        htmlFor={`${id}-name`}
        hint="This is a demo with made-up data. Nothing you enter is saved, and it resets when you refresh."
      >
        <input
          id={`${id}-name`}
          type="text"
          required
          maxLength={40}
          autoComplete="name"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className={FIELD_CLASSES}
        />
      </Field>
      {name === null ? (
        <Button type="submit">Continue</Button>
      ) : (
        <FormActions submitLabel="Save" onCancel={onCancel} />
      )}
    </form>
  )
}
