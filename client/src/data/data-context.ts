import { createContext, useContext } from 'react'
import type {
  Action,
  ActionInput,
  AppData,
  Meeting,
  MilestoneInput,
  NewMeetingInput,
  Project,
  ProjectInput,
} from './types'

export interface DataContextValue extends AppData {
  /** The name given in the welcome pop-up, or null before that. */
  userName: string | null
  setUserName: (name: string) => void
  /** Adds a meeting (or a run of repeating ones) and returns what was created. */
  addMeeting: (input: NewMeetingInput) => Meeting[]
  addAction: (input: ActionInput) => Action
  /** Changes some fields of an action. Pass `undefined` to clear an optional one. */
  updateAction: (id: string, changes: Partial<ActionInput>) => void
  deleteAction: (id: string) => void
  addProject: (input: ProjectInput) => Project
  updateProject: (id: string, input: ProjectInput) => void
  /** Removes the project and its milestones; its actions stay, without a project. */
  deleteProject: (id: string) => void
  addMilestone: (projectId: string, input: MilestoneInput) => void
  updateMilestone: (id: string, changes: Partial<MilestoneInput>) => void
  deleteMilestone: (id: string) => void
}

export const DataContext = createContext<DataContextValue | null>(null)

/** The app's data, plus the functions that change it. */
export function useData(): DataContextValue {
  const value = useContext(DataContext)
  if (!value) throw new Error('useData must be used inside <DataProvider>')
  return value
}
