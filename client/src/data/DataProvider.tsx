import { formatISO } from 'date-fns'
import { useCallback, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { DataContext } from './data-context'
import type { DataContextValue } from './data-context'
import { createMeetings } from './createMeetings'
import {
  ACTIONS,
  AGENDA_ITEMS,
  CURRENT_USER_ID,
  MEETINGS,
  MILESTONES,
  PEOPLE,
  PROJECTS,
} from './sample'
import type {
  Action,
  ActionInput,
  MilestoneInput,
  NewMeetingInput,
  Project,
  ProjectInput,
} from './types'

// Holds the app's data in memory, starting from the sample data. Changes made
// in the demo (a new meeting, a moved action) show up everywhere but vanish on
// refresh. When there's a real backend, this is the piece that gets replaced.
export function DataProvider({ children }: { children: ReactNode }) {
  const [meetings, setMeetings] = useState(MEETINGS)
  const [agendaItems, setAgendaItems] = useState(AGENDA_ITEMS)
  const [actions, setActions] = useState(ACTIONS)
  const [projects, setProjects] = useState(PROJECTS)
  const [milestones, setMilestones] = useState(MILESTONES)
  // Stands in for logging in. Not stored anywhere, so a refresh asks again.
  const [userName, setUserName] = useState<string | null>(null)
  const nextId = useRef(1)

  const people = useMemo(
    () => PEOPLE.map((p) => (p.id === CURRENT_USER_ID && userName ? { ...p, name: userName } : p)),
    [userName],
  )

  const addMeeting = useCallback((input: NewMeetingInput) => {
    const created = createMeetings(
      input,
      (kind) => `new-${kind}-${nextId.current++}`,
      CURRENT_USER_ID,
      formatISO(new Date(), { representation: 'date' }),
    )
    setMeetings((prev) => [...prev, ...created.meetings])
    setAgendaItems((prev) => [...prev, ...created.agendaItems])
    return created.meetings
  }, [])

  const addAction = useCallback((input: ActionInput) => {
    const action: Action = {
      ...input,
      id: `new-action-${nextId.current++}`,
      createdById: CURRENT_USER_ID,
    }
    setActions((prev) => [...prev, action])
    return action
  }, [])

  const updateAction = useCallback((id: string, changes: Partial<ActionInput>) => {
    setActions((prev) => prev.map((a) => (a.id === id ? { ...a, ...changes } : a)))
  }, [])

  const deleteAction = useCallback((id: string) => {
    setActions((prev) => prev.filter((a) => a.id !== id))
  }, [])

  const addProject = useCallback((input: ProjectInput) => {
    const project: Project = { ...input, id: `new-project-${nextId.current++}` }
    setProjects((prev) => [...prev, project])
    return project
  }, [])

  const updateProject = useCallback((id: string, input: ProjectInput) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...input } : p)))
  }, [])

  const deleteProject = useCallback((id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id))
    setMilestones((prev) => prev.filter((m) => m.projectId !== id))
    setActions((prev) => prev.map((a) => (a.projectId === id ? { ...a, projectId: undefined } : a)))
  }, [])

  const addMilestone = useCallback((projectId: string, input: MilestoneInput) => {
    const id = `new-milestone-${nextId.current++}`
    setMilestones((prev) => [...prev, { ...input, id, projectId }])
  }, [])

  const updateMilestone = useCallback((id: string, changes: Partial<MilestoneInput>) => {
    setMilestones((prev) => prev.map((m) => (m.id === id ? { ...m, ...changes } : m)))
  }, [])

  const deleteMilestone = useCallback((id: string) => {
    setMilestones((prev) => prev.filter((m) => m.id !== id))
  }, [])

  const value = useMemo<DataContextValue>(
    () => ({
      userName,
      setUserName,
      people,
      currentUserId: CURRENT_USER_ID,
      meetings,
      agendaItems,
      actions,
      projects,
      milestones,
      addMeeting,
      addAction,
      updateAction,
      deleteAction,
      addProject,
      updateProject,
      deleteProject,
      addMilestone,
      updateMilestone,
      deleteMilestone,
    }),
    [
      userName,
      people,
      meetings,
      agendaItems,
      actions,
      projects,
      milestones,
      addMeeting,
      addAction,
      updateAction,
      deleteAction,
      addProject,
      updateProject,
      deleteProject,
      addMilestone,
      updateMilestone,
      deleteMilestone,
    ],
  )

  return <DataContext value={value}>{children}</DataContext>
}
