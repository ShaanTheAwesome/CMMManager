// Shapes of the data the app works with. They mirror the planned database
// models (see docs/PROJECT_LOG.md, "Planned data model"), so swapping the fake
// data for a real API later doesn't change how the screens use it.
// Dates are ISO strings, which is how they'd arrive over the network:
// 'YYYY-MM-DD' for plain dates, a full timestamp for date + time.

export type AgendaItemType = 'update' | 'decision' | 'fyi'
export type Priority = 'high' | 'medium' | 'low'
export type ActionStatus = 'task' | 'ongoing' | 'completed' | 'rejected'

export interface Person {
  id: string
  name: string
}

export interface Meeting {
  id: string
  title: string
  startsAt: string
  /** A place, or an online link. May be empty. */
  location: string
  description?: string
}

export interface AgendaItem {
  id: string
  meetingId: string
  title: string
  type: AgendaItemType
  priority: Priority
  raisedById: string
  createdAt: string
}

export interface Action {
  id: string
  title: string
  /** One owner for now. Several people per action is a parked idea. */
  ownerId?: string
  dueDate?: string
  status: ActionStatus
  createdById: string
  projectId?: string
  agendaItemId?: string
}

export interface Project {
  id: string
  name: string
  description: string
}

export interface Milestone {
  id: string
  projectId: string
  title: string
  startDate: string
  endDate: string
  done: boolean
}

/** Everything the screens read. Lives in DataProvider's state. */
export interface AppData {
  people: Person[]
  currentUserId: string
  meetings: Meeting[]
  agendaItems: AgendaItem[]
  actions: Action[]
  projects: Project[]
  milestones: Milestone[]
}

export type RepeatOption = 'none' | 'weekly' | 'monthly'

/** What the "New meeting" form hands over. */
export interface NewMeetingInput {
  title: string
  /** Full timestamp of the first meeting. */
  startsAt: string
  location: string
  repeat: RepeatOption
  /** The single "description and agenda" box: bullets are agenda items. */
  text: string
}

export interface ProjectInput {
  name: string
  /** May be empty. */
  description: string
}

export interface MilestoneInput {
  title: string
  startDate: string
  endDate: string
  done: boolean
}

/** What the action form hands over. Owner, due date and project are optional. */
export interface ActionInput {
  title: string
  status: ActionStatus
  ownerId?: string
  dueDate?: string
  projectId?: string
}
