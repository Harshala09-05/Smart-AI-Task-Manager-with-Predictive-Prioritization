import {
  PRIORITIES,
  TASK_STATUSES,
} from '../utils/taskConstants.js'

export function toApiDeadline(dateStr) {
  if (!dateStr) return undefined
  if (dateStr.includes('T')) return dateStr
  return `${dateStr}T12:00:00.000Z`
}

export function mapServerTask(doc) {
  const rawId = doc._id ?? doc.id
  const id = rawId != null ? String(rawId) : ''

  let deadline = ''
  if (doc.deadline) {
    const d = new Date(doc.deadline)
    if (!Number.isNaN(d.getTime())) deadline = d.toISOString().slice(0, 10)
  }

  const status = Object.values(TASK_STATUSES).includes(doc.status)
    ? doc.status
    : TASK_STATUSES.PENDING

  const priority = Object.values(PRIORITIES).includes(doc.priority)
    ? doc.priority
    : PRIORITIES.MEDIUM

  return {
    id,
    title: doc.title ?? '',
    description: doc.description ?? '',
    deadline,
    status,
    priority,
    order: typeof doc.order === 'number' && Number.isFinite(doc.order) ? doc.order : 0,
    createdAt: doc.createdAt
      ? new Date(doc.createdAt).toISOString()
      : new Date().toISOString(),
  }
}
