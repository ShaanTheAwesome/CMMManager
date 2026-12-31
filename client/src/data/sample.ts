import { addDays, formatISO, set, startOfToday } from 'date-fns'
import type { Action, AgendaItem, Meeting, Milestone, Person, Project } from './types'

// Invented demo data. Every date is built relative to today, so the demo
// always looks current ("next meeting in 3 days", "one action overdue").

const today = startOfToday()

/** A plain date, `offset` days from today, e.g. day(-2) = two days ago. */
const day = (offset: number) =>
  formatISO(addDays(today, offset), { representation: 'date' })

/** A date + time, `offset` days from today. */
const at = (offset: number, hours: number, minutes = 0) =>
  formatISO(set(addDays(today, offset), { hours, minutes }))

export const PEOPLE: Person[] = [
  { id: 'p1', name: 'You' },
  { id: 'p2', name: 'Arun Iyer' },
  { id: 'p3', name: 'Lakshmi Rao' },
  { id: 'p4', name: 'Vikram Shah' },
  { id: 'p5', name: 'Meera Pillai' },
  { id: 'p6', name: 'Suresh Kumar' },
]

/** Whoever is using the demo. Their name comes from the welcome pop-up. */
export const CURRENT_USER_ID = 'p1'

export const MEETINGS: Meeting[] = [
  { id: 'm1', title: 'Weekly committee meeting', startsAt: at(-4, 19), location: 'Main hall' },
  { id: 'm2', title: 'Weekly committee meeting', startsAt: at(3, 19), location: 'Main hall' },
]

export const AGENDA_ITEMS: AgendaItem[] = [
  // Next meeting (m2)
  { id: 'a1', meetingId: 'm2', title: 'Confirm priest and ceremony schedule', type: 'decision', priority: 'high', raisedById: 'p2', createdAt: day(-2) },
  { id: 'a2', meetingId: 'm2', title: 'Hall booking deposit status', type: 'update', priority: 'high', raisedById: 'p3', createdAt: day(-1) },
  { id: 'a3', meetingId: 'm2', title: 'Volunteer rota for the Yagna weekend', type: 'decision', priority: 'medium', raisedById: 'p1', createdAt: day(-1) },
  { id: 'a4', meetingId: 'm2', title: 'Printed flyers: final proof', type: 'update', priority: 'medium', raisedById: 'p5', createdAt: day(0) },
  { id: 'a5', meetingId: 'm2', title: 'November charity fund report', type: 'fyi', priority: 'low', raisedById: 'p6', createdAt: day(-3) },
  { id: 'a6', meetingId: 'm2', title: 'Hall cleaning schedule change', type: 'fyi', priority: 'low', raisedById: 'p4', createdAt: day(-2) },
  // Last meeting (m1)
  { id: 'a7', meetingId: 'm1', title: 'Yagna budget sign-off', type: 'decision', priority: 'high', raisedById: 'p6', createdAt: day(-9) },
  { id: 'a8', meetingId: 'm1', title: 'Flyer design options', type: 'update', priority: 'medium', raisedById: 'p5', createdAt: day(-8) },
]

export const ACTIONS: Action[] = [
  // The demo user's
  { id: 'ac1', title: 'Send flyer proof to the printer', ownerId: 'p1', dueDate: day(1), status: 'ongoing', createdById: 'p5', projectId: 'yagna', agendaItemId: 'a4' },
  { id: 'ac2', title: 'Confirm priest availability', ownerId: 'p1', dueDate: day(-2), status: 'task', createdById: 'p2', projectId: 'yagna', agendaItemId: 'a1' },
  { id: 'ac3', title: 'Draft the volunteer rota', ownerId: 'p1', dueDate: day(4), status: 'task', createdById: 'p1', projectId: 'yagna', agendaItemId: 'a3' },
  { id: 'ac4', title: 'Collect the hall deposit receipt', ownerId: 'p1', dueDate: day(9), status: 'task', createdById: 'p3', projectId: 'yagna', agendaItemId: 'a2' },
  { id: 'ac5', title: 'Book the retreat speaker', ownerId: 'p1', dueDate: day(14), status: 'task', createdById: 'p6', projectId: 'retreat' },
  { id: 'ac6', title: 'Share last meeting minutes', ownerId: 'p1', dueDate: day(-6), status: 'completed', createdById: 'p2' },
  // Everyone else's
  { id: 'ac7', title: 'Pay the hall deposit', ownerId: 'p3', dueDate: day(2), status: 'ongoing', createdById: 'p1', projectId: 'yagna', agendaItemId: 'a2' },
  { id: 'ac8', title: 'Get a prasad catering quote', ownerId: 'p4', dueDate: day(6), status: 'task', createdById: 'p6', projectId: 'yagna' },
  { id: 'ac9', title: 'Print the flyers', ownerId: 'p5', dueDate: day(5), status: 'task', createdById: 'p1', projectId: 'yagna' },
  { id: 'ac12', title: 'Hire a sound system for the hall', ownerId: 'p4', dueDate: day(-10), status: 'completed', createdById: 'p3', projectId: 'yagna' },
  // Ideas not yet picked up: no owner, no due date
  { id: 'ac10', title: 'Set up an online donation page', status: 'task', createdById: 'p6', projectId: 'yagna' },
  { id: 'ac11', title: 'Run a youth quiz night during the retreat', status: 'task', createdById: 'p5', projectId: 'retreat' },
  { id: 'ac13', title: 'Live-stream the yagna', status: 'rejected', createdById: 'p2', projectId: 'yagna' },
]

export const PROJECTS: Project[] = [
  { id: 'yagna', name: 'Annual Yagna', description: 'Three-day yagna with a community lunch.' },
  { id: 'retreat', name: 'Winter Retreat', description: 'Weekend study retreat for the study groups.' },
]

export const MILESTONES: Milestone[] = [
  { id: 'ms1', projectId: 'yagna', title: 'Venue booked', startDate: day(-70), endDate: day(-50), done: true },
  { id: 'ms2', projectId: 'yagna', title: 'Budget approved', startDate: day(-55), endDate: day(-35), done: true },
  { id: 'ms3', projectId: 'yagna', title: 'Marketing plan agreed', startDate: day(-60), endDate: day(-40), done: true },
  { id: 'ms4', projectId: 'yagna', title: 'Priest and schedule confirmed', startDate: day(-30), endDate: day(5), done: false },
  { id: 'ms5', projectId: 'yagna', title: 'Flyers printed and shared', startDate: day(-17), endDate: day(-3), done: false },
  { id: 'ms6', projectId: 'yagna', title: 'Volunteer rota set', startDate: day(0), endDate: day(14), done: false },
  { id: 'ms7', projectId: 'yagna', title: 'Yagna weekend', startDate: day(28), endDate: day(30), done: false },
  { id: 'ms8', projectId: 'retreat', title: 'Theme chosen', startDate: day(-20), endDate: day(-6), done: true },
  { id: 'ms9', projectId: 'retreat', title: 'Speaker booked', startDate: day(0), endDate: day(20), done: false },
  { id: 'ms10', projectId: 'retreat', title: 'Venue booked', startDate: day(10), endDate: day(35), done: false },
  { id: 'ms11', projectId: 'retreat', title: 'Registration opens', startDate: day(30), endDate: day(45), done: false },
  { id: 'ms12', projectId: 'retreat', title: 'Retreat weekend', startDate: day(70), endDate: day(72), done: false },
]
