import { parseISO } from 'date-fns'
import { ACTIVE_STATUSES } from '@/lib/labels'
import type { Action, AgendaItem, AppData, Meeting, Milestone, Person, Priority, Project } from './types'

// The screens only ever read data through these functions, passing in the
// data from useData(). Today the data is in-memory; later it comes from a real
// API and the screens stay the same.

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 }

export function getCurrentUser(data: AppData): Person {
  return data.people.find((p) => p.id === data.currentUserId)!
}

export function getPerson(data: AppData, id: string): Person | undefined {
  return data.people.find((p) => p.id === id)
}

export function getProject(data: AppData, id: string): Project | undefined {
  return data.projects.find((p) => p.id === id)
}

export function getMeeting(data: AppData, id: string): Meeting | undefined {
  return data.meetings.find((m) => m.id === id)
}

/** The soonest meeting that hasn't started yet. */
export function getNextMeeting(data: AppData): Meeting | undefined {
  const now = new Date()
  return data.meetings
    .filter((m) => parseISO(m.startsAt) >= now)
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0]
}

/** A meeting's agenda, most important first. */
export function getAgendaItems(data: AppData, meetingId: string): AgendaItem[] {
  return data.agendaItems
    .filter((i) => i.meetingId === meetingId)
    .sort(
      (a, b) =>
        PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
        b.createdAt.localeCompare(a.createdAt),
    )
}

/** Most recently added agenda items across all meetings. */
export function getRecentAgendaItems(data: AppData, limit: number): AgendaItem[] {
  return [...data.agendaItems]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit)
}

/** Soonest due first; actions with no due date go last, then by title. */
export function sortActions(actions: Action[]): Action[] {
  return [...actions].sort((a, b) => {
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate) || a.title.localeCompare(b.title)
    if (a.dueDate) return -1
    if (b.dueDate) return 1
    return a.title.localeCompare(b.title)
  })
}

/** The current user's actions that still need doing (Tasks and Ongoing). */
export function getMyActions(data: AppData): Action[] {
  return sortActions(
    data.actions.filter((a) => a.ownerId === data.currentUserId && ACTIVE_STATUSES.includes(a.status)),
  )
}

/** Actions that came out of a meeting's agenda items. */
export function getActionsForMeeting(data: AppData, meetingId: string): Action[] {
  const itemIds = new Set(data.agendaItems.filter((i) => i.meetingId === meetingId).map((i) => i.id))
  return sortActions(
    data.actions.filter((a) => a.agendaItemId !== undefined && itemIds.has(a.agendaItemId)),
  )
}

export interface ProjectProgress {
  project: Project
  done: number
  total: number
  nextMilestone?: Milestone
}

/** A project's milestones in timeline order: earliest start first. */
export function getMilestones(data: AppData, projectId: string): Milestone[] {
  return data.milestones
    .filter((m) => m.projectId === projectId)
    .sort((a, b) => a.startDate.localeCompare(b.startDate) || a.endDate.localeCompare(b.endDate))
}

export function getProjectProgress(data: AppData, project: Project): ProjectProgress {
  const milestones = getMilestones(data, project.id)
  return {
    project,
    done: milestones.filter((m) => m.done).length,
    total: milestones.length,
    nextMilestone: milestones
      .filter((m) => !m.done)
      .sort((a, b) => a.endDate.localeCompare(b.endDate))[0],
  }
}

export function getAllProjectProgress(data: AppData): ProjectProgress[] {
  return data.projects.map((project) => getProjectProgress(data, project))
}
