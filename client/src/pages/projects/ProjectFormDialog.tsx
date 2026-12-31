import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { Dialog } from '@/components/Dialog'
import { Field } from '@/components/Field'
import { FormActions } from '@/components/FormActions'
import { FIELD_CLASSES } from '@/components/fieldStyles'
import type { Project, ProjectInput } from '@/data/types'

interface ProjectFormDialogProps {
  open: boolean
  /** The project being edited, or null to add a new one. */
  project: Project | null
  onClose: () => void
  onSave: (input: ProjectInput) => void
}

// Add or edit a project. Its milestones are added on the project's own page.
export function ProjectFormDialog({ open, project, onClose, onSave }: ProjectFormDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title={project ? 'Edit project' : 'New project'}>
      <ProjectForm project={project} onCancel={onClose} onSave={onSave} />
    </Dialog>
  )
}

function ProjectForm({
  project,
  onCancel,
  onSave,
}: {
  project: Project | null
  onCancel: () => void
  onSave: (input: ProjectInput) => void
}) {
  const id = useId()
  const [name, setName] = useState(project?.name ?? '')
  const [description, setDescription] = useState(project?.description ?? '')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim()) return
    onSave({ name: name.trim(), description: description.trim() })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field label="Name" htmlFor={`${id}-name`}>
        <input
          id={`${id}-name`}
          type="text"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Annual Yagna"
          className={FIELD_CLASSES}
        />
      </Field>
      <Field label="Description" htmlFor={`${id}-description`} hint="Optional">
        <textarea
          id={`${id}-description`}
          rows={3}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className={`${FIELD_CLASSES} resize-y`}
        />
      </Field>
      <FormActions submitLabel={project ? 'Save changes' : 'Add project'} onCancel={onCancel} />
    </form>
  )
}
