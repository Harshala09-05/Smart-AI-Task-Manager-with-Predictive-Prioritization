import { PRIORITY_ORDER, STATUS_ORDER } from './taskConstants.js'

export const SORT_MODES = {
  MANUAL: 'manual',
  DEADLINE_ASC: 'deadline_asc',
  DEADLINE_DESC: 'deadline_desc',
  PRIORITY_DESC: 'priority_desc',
  PRIORITY_ASC: 'priority_asc',
}

function priorityRank(p) {
  const i = PRIORITY_ORDER.indexOf(p)
  return i >= 0 ? i : 1
}

function sortManual(a, b) {
  const o = (a.order ?? 0) - (b.order ?? 0)
  if (o !== 0) return o
  const d = String(a.deadline).localeCompare(String(b.deadline))
  if (d !== 0) return d
  return String(a.createdAt).localeCompare(String(b.createdAt))
}

/** Comparator for tasks within one status column. */
export function createColumnComparator(sortMode = SORT_MODES.MANUAL) {
  if (sortMode === SORT_MODES.DEADLINE_ASC) {
    return (a, b) => {
      const d = String(a.deadline).localeCompare(String(b.deadline))
      if (d !== 0) return d
      return sortManual(a, b)
    }
  }
  if (sortMode === SORT_MODES.DEADLINE_DESC) {
    return (a, b) => {
      const d = String(b.deadline).localeCompare(String(a.deadline))
      if (d !== 0) return d
      return sortManual(a, b)
    }
  }
  if (sortMode === SORT_MODES.PRIORITY_DESC) {
    return (a, b) => {
      const pr = priorityRank(b.priority) - priorityRank(a.priority)
      if (pr !== 0) return pr
      return sortManual(a, b)
    }
  }
  if (sortMode === SORT_MODES.PRIORITY_ASC) {
    return (a, b) => {
      const pr = priorityRank(a.priority) - priorityRank(b.priority)
      if (pr !== 0) return pr
      return sortManual(a, b)
    }
  }
  return sortManual
}

/** Reassign `order` per status column (0..n-1) for stable board ordering. */
export function normalizeColumnOrders(tasks, sortMode = SORT_MODES.MANUAL) {
  const cmp = createColumnComparator(sortMode)
  const result = []
  for (const status of STATUS_ORDER) {
    const col = tasks.filter((t) => t.status === status).sort(cmp)
    col.forEach((t, i) => result.push({ ...t, status, order: i }))
  }
  return result
}

/** Insert index within a column from pointer Y (native HTML5 DnD drop target). */
export function getDropIndexInColumn(container, clientY, draggingTaskId) {
  if (!container) return 0
  const nodes = container.querySelectorAll('[data-task-id]')
  let i = 0
  for (const el of nodes) {
    if (el.getAttribute('data-task-id') === draggingTaskId) continue
    const rect = el.getBoundingClientRect()
    const mid = rect.top + rect.height / 2
    if (clientY < mid) return i
    i += 1
  }
  return i
}

/** Apply drop result (same shape as react-beautiful-dnd). */
export function applyDragEndResult(tasks, result, sortMode = SORT_MODES.MANUAL) {
  if (!result.destination) return tasks
  const { source, destination, draggableId } = result
  if (
    source.droppableId === destination.droppableId &&
    source.index === destination.index
  ) {
    return tasks
  }

  const cmp = createColumnComparator(sortMode)
  const start = source.droppableId
  const finish = destination.droppableId

  const byCol = {}
  for (const s of STATUS_ORDER) {
    byCol[s] = tasks.filter((t) => t.status === s).sort(cmp)
  }

  const sourceList = [...byCol[start]]
  const [removed] = sourceList.splice(source.index, 1)
  if (!removed || removed.id !== draggableId) return tasks

  const moved = { ...removed, status: finish }

  if (start === finish) {
    sourceList.splice(destination.index, 0, moved)
    byCol[start] = sourceList
  } else {
    byCol[start] = sourceList
    const destList = [...byCol[finish]]
    destList.splice(destination.index, 0, moved)
    byCol[finish] = destList
  }

  const flat = STATUS_ORDER.flatMap((s) => byCol[s])
  return normalizeColumnOrders(flat, sortMode)
}
