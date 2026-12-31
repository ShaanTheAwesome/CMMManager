import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { ActionList } from '@/components/ActionList'
import { Button } from '@/components/Button'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { PageHeader } from '@/components/PageHeader'
import { ProgressSummary } from '@/components/ProgressSummary'
import { Section } from '@/components/Section'
import { SegmentedToggle } from '@/components/SegmentedToggle'
import { useData } from '@/data/data-context'
import { getMilestones, getProject, getProjectProgress, sortActions } from '@/data/selectors'
import type { Milestone } from '@/data/types'
import type { GanttScale } from '@/lib/gantt'
import { GanttChart } from './projects/GanttChart'
import { GanttLegend } from './projects/GanttLegend'
import { MilestoneFormDialog } from './projects/MilestoneFormDialog'
import { ProjectFormDialog } from './projects/ProjectFormDialog'

const SCALES: { value: GanttScale; label: string }[] = [
  { value: 'weeks', label: 'Weeks' },
  { value: 'months', label: 'Months' },
]

const ICON_BUTTON =
  'cursor-pointer rounded-lg p-2 text-ink-muted hover:bg-paper-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-ink'

// One project: progress, the milestone timeline, and its actions underneath.
export default function ProjectDetailPage() {
  const data = useData()
  const navigate = useNavigate()
  const { projectId } = useParams()
  const project = projectId ? getProject(data, projectId) : undefined

  const [scale, setScale] = useState<GanttScale>('weeks')
  const [editingProject, setEditingProject] = useState(false)
  const [deletingProject, setDeletingProject] = useState(false)
  const [form, setForm] = useState<{ open: boolean; milestone: Milestone | null }>({
    open: false,
    milestone: null,
  })
  const [deletingMilestone, setDeletingMilestone] = useState<Milestone | null>(null)

  const backLink = (
    <Link
      to="/projects"
      className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-brand-deep hover:underline"
    >
      <ArrowLeft size={16} aria-hidden="true" />
      All projects
    </Link>
  )

  if (!project) {
    return (
      <>
        {backLink}
        <PageHeader title="Project not found" description="It may have been removed, or the link is wrong." />
      </>
    )
  }

  const milestones = getMilestones(data, project.id)
  const progress = getProjectProgress(data, project)
  const actions = sortActions(data.actions.filter((a) => a.projectId === project.id))
  const closeForm = () => setForm((current) => ({ ...current, open: false }))

  return (
    <>
      {backLink}
      <PageHeader
        title={project.name}
        description={project.description}
        action={
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Edit project"
              onClick={() => setEditingProject(true)}
              className={ICON_BUTTON}
            >
              <Pencil size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Delete project"
              onClick={() => setDeletingProject(true)}
              className={ICON_BUTTON}
            >
              <Trash2 size={18} aria-hidden="true" />
            </button>
            <Button
              className="ml-2 inline-flex items-center gap-2"
              onClick={() => setForm({ open: true, milestone: null })}
            >
              <span aria-hidden="true">+</span>
              New milestone
            </Button>
          </div>
        }
      />

      <div className="mb-8">
        <p className="text-sm font-medium">
          {progress.done} of {progress.total} milestones done
        </p>
        <ProgressSummary {...progress} />
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold">Timeline</h2>
        {milestones.length > 0 && (
          <SegmentedToggle label="Timeline scale" options={SCALES} value={scale} onChange={setScale} />
        )}
      </div>
      {milestones.length === 0 ? (
        <p className="text-ink-muted">No milestones yet. Add the first one to start the timeline.</p>
      ) : (
        <>
          <GanttChart
            milestones={milestones}
            scale={scale}
            onEdit={(milestone) => setForm({ open: true, milestone })}
            onToggleDone={(milestone) => data.updateMilestone(milestone.id, { done: !milestone.done })}
          />
          <GanttLegend />
        </>
      )}

      <Section title="Actions" linkTo="/actions" linkLabel="All actions" className="mt-8">
        <ActionList actions={actions} />
      </Section>

      <ProjectFormDialog
        open={editingProject}
        project={project}
        onClose={() => setEditingProject(false)}
        onSave={(input) => {
          data.updateProject(project.id, input)
          setEditingProject(false)
        }}
      />
      <MilestoneFormDialog
        open={form.open}
        milestone={form.milestone}
        onClose={closeForm}
        onSave={(input) => {
          if (form.milestone) data.updateMilestone(form.milestone.id, input)
          else data.addMilestone(project.id, input)
          closeForm()
        }}
        onDelete={(milestone) => {
          closeForm()
          setDeletingMilestone(milestone)
        }}
      />
      <ConfirmDialog
        open={deletingMilestone !== null}
        title="Delete this milestone?"
        message={`"${deletingMilestone?.title ?? ''}" will be removed. This can't be undone.`}
        confirmLabel="Delete"
        onConfirm={() => {
          if (deletingMilestone) data.deleteMilestone(deletingMilestone.id)
          setDeletingMilestone(null)
        }}
        onCancel={() => setDeletingMilestone(null)}
      />
      <ConfirmDialog
        open={deletingProject}
        title="Delete this project?"
        message={`"${project.name}" and its milestones will be removed. Its actions stay on the Actions page, without a project. This can't be undone.`}
        confirmLabel="Delete"
        onConfirm={() => {
          data.deleteProject(project.id)
          navigate('/projects')
        }}
        onCancel={() => setDeletingProject(false)}
      />
    </>
  )
}
