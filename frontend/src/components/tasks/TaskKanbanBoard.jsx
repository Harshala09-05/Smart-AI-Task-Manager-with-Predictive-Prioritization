import { useCallback, useRef, useState } from 'react'
import { getDropIndexInColumn } from '../../utils/boardDnD.js'
import { STATUS_LABELS, STATUS_ORDER, TASK_STATUSES } from '../../utils/taskConstants.js'
import { cn } from '../../utils/cn.js'
import { TaskCard } from './TaskCard.jsx'

function tasksForColumn(tasks, status) {
  return tasks
    .filter((t) => t.status === status)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
}

const columnAccent = {
  [TASK_STATUSES.PENDING]: 'border-t-amber-400',
  [TASK_STATUSES.IN_PROGRESS]: 'border-t-violet-500',
  [TASK_STATUSES.COMPLETED]: 'border-t-emerald-500',
}

export function TaskKanbanBoard({
  tasks,
  onDragEnd,
  onEdit,
  onDelete,
  onStatusChange,
  saving = false,
  isTaskDimmed = () => false,
}) {
  const [draggingId, setDraggingId] = useState(null)
  const [dragOverColumn, setDragOverColumn] = useState(null)
  const columnRefs = useRef({})
  const dragSourceRef = useRef(null)

  const setColumnEl = useCallback((status, el) => {
    if (el) columnRefs.current[status] = el
    else delete columnRefs.current[status]
  }, [])

  const handleDragStart = useCallback(
    (e, task, status, index) => {
    if (saving) {
      e.preventDefault()
      return
    }
    if (e.target.closest('button, select, option, textarea, input')) {
      e.preventDefault()
      return
    }
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', task.id)
    try {
      e.dataTransfer.setData('application/x-task-id', task.id)
    } catch {
      /* ignore */
    }
    dragSourceRef.current = { taskId: task.id, status, index }
    setDraggingId(task.id)
  },
    [saving],
  )

  const clearDragUi = useCallback(() => {
    setDraggingId(null)
    setDragOverColumn(null)
    dragSourceRef.current = null
  }, [])

  const handleDragEnd = useCallback(() => {
    clearDragUi()
  }, [clearDragUi])

  const handleDrop = useCallback(
    (status, e) => {
      e.preventDefault()
      const src = dragSourceRef.current
      const taskId =
        e.dataTransfer.getData('text/plain') ||
        e.dataTransfer.getData('application/x-task-id')
      if (!src || !taskId || src.taskId !== taskId) {
        clearDragUi()
        return
      }

      const colEl = columnRefs.current[status]
      const destIndex = getDropIndexInColumn(colEl, e.clientY, taskId)

      const result = {
        draggableId: taskId,
        source: { droppableId: src.status, index: src.index },
        destination: { droppableId: status, index: destIndex },
      }

      if (
        result.source.droppableId === result.destination.droppableId &&
        result.source.index === result.destination.index
      ) {
        clearDragUi()
        return
      }

      onDragEnd(result)
      clearDragUi()
    },
    [onDragEnd, clearDragUi],
  )

  return (
    <div
      className={cn(
        'relative flex flex-col gap-5 transition-opacity duration-200 sm:gap-4',
        'md:-mx-1 md:flex-row md:gap-4 md:overflow-x-auto md:overscroll-x-contain md:px-1 md:pb-3 md:pt-0 md:snap-x md:snap-mandatory md:[-webkit-overflow-scrolling:touch]',
        'lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0 lg:snap-none',
        saving && 'pointer-events-none opacity-60',
      )}
    >
      {STATUS_ORDER.map((status) => {
        const columnTasks = tasksForColumn(tasks, status)
        const isOver = dragOverColumn === status

        return (
          <div
            key={status}
            className={cn(
              'flex min-h-0 min-w-0 flex-1 flex-col',
              'md:min-w-[min(100%,18.5rem)] md:max-w-[min(22rem,85vw)] md:flex-shrink-0 md:snap-start',
              'lg:min-w-0 lg:max-w-none',
            )}
          >
            <div
              className={cn(
                'mb-2 flex items-center justify-between gap-2 border-t-4 px-1 pt-2',
                columnAccent[status],
              )}
            >
              <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                {STATUS_LABELS[status]}
              </h3>
              <span
                className="rounded-full bg-zinc-200/80 px-2 py-0.5 text-xs font-medium tabular-nums text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                aria-live="polite"
              >
                {columnTasks.length}
              </span>
            </div>

            <div
              ref={(el) => setColumnEl(status, el)}
              role="list"
              aria-label={`${STATUS_LABELS[status]} tasks`}
              className={cn(
                'flex min-h-[min(12rem,40vh)] flex-1 flex-col gap-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-3 transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-900/50',
                isOver &&
                  'border-violet-400/80 bg-violet-50/60 ring-2 ring-violet-400/30 dark:border-violet-600/50 dark:bg-violet-950/30 dark:ring-violet-500/25',
              )}
              onDragOver={(e) => {
                e.preventDefault()
                e.dataTransfer.dropEffect = 'move'
                setDragOverColumn(status)
              }}
              onDragEnter={() => setDragOverColumn(status)}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setDragOverColumn((c) => (c === status ? null : c))
                }
              }}
              onDrop={(e) => handleDrop(status, e)}
            >
              {columnTasks.length === 0 && !isOver ? (
                <p className="flex flex-1 items-center justify-center px-2 py-6 text-center text-xs text-zinc-500 dark:text-zinc-500">
                  Drag tasks here or add one in the form.
                </p>
              ) : null}

              {columnTasks.map((task, index) => {
                const dim = isTaskDimmed(task)
                return (
                  <div
                    key={task.id}
                    role="listitem"
                    data-task-id={task.id}
                    draggable={!saving && !dim}
                    onDragStart={(e) => handleDragStart(e, task, status, index)}
                    onDragEnd={handleDragEnd}
                    className={cn(
                      'transition-[opacity,box-shadow] duration-200 ease-out',
                      draggingId === task.id &&
                        'opacity-60 ring-2 ring-violet-400/40 ring-offset-2 ring-offset-zinc-50 dark:ring-offset-zinc-950',
                    )}
                  >
                    <TaskCard
                      task={task}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onStatusChange={onStatusChange}
                      isDragging={draggingId === task.id}
                      disabled={saving}
                      dimmed={dim}
                    />
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
