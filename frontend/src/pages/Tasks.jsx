import { useCallback, useMemo, useState } from 'react'
import { ListTodo } from '../components/icons.jsx'
import { TaskKanbanBoard } from '../components/tasks/TaskKanbanBoard.jsx'
import { TaskForm } from '../components/tasks/TaskForm.jsx'
import { TaskToolbar } from '../components/tasks/TaskToolbar.jsx'
import { useToast } from '../context/ToastProvider.jsx'
import { useTasks } from '../hooks/useTasks.js'
import { SORT_MODES } from '../utils/boardDnD.js'
import { cn } from '../utils/cn.js'
import { TASK_STATUSES } from '../utils/taskConstants.js'

const SORT_VALUES = new Set(Object.values(SORT_MODES))

export function Tasks() {
  const { toast } = useToast()
  const [sortMode, setSortMode] = useState(SORT_MODES.MANUAL)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const {
    tasks,
    loading,
    saving,
    error,
    refetch,
    addTask,
    updateTask,
    deleteTask,
    reorderTasks,
  } = useTasks(sortMode)
  const [editingTask, setEditingTask] = useState(null)

  const busy = loading || saving

  const visiblePredicate = useCallback(
    (task) => {
      const q = searchQuery.trim().toLowerCase()
      if (q) {
        const hay = `${task.title} ${task.description ?? ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (statusFilter !== 'all' && task.status !== statusFilter) return false
      return true
    },
    [searchQuery, statusFilter],
  )

  const filteredCount = useMemo(
    () => tasks.reduce((n, t) => n + (visiblePredicate(t) ? 1 : 0), 0),
    [tasks, visiblePredicate],
  )

  const hasActiveFilters = Boolean(searchQuery.trim()) || statusFilter !== 'all'

  function clearFilters() {
    setSearchQuery('')
    setStatusFilter('all')
  }

  async function handleFormSubmit(payload) {
    try {
      if ('id' in payload) {
        await updateTask(payload.id, {
          title: payload.title,
          description: payload.description,
          deadline: payload.deadline,
          status: payload.status,
          priority: payload.priority,
        })
        setEditingTask(null)
        toast('Task updated and saved.', { variant: 'success' })
      } else {
        await addTask(payload)
        toast('Task added to your board.', { variant: 'success' })
      }
    } catch {
      /* useTasks sets error */
    }
  }

  function handleEdit(task) {
    setEditingTask(task)
    const el = document.getElementById('task-form-heading')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleCancelEdit() {
    setEditingTask(null)
  }

  async function handleDelete(task) {
    const ok = window.confirm(`Delete “${task.title}”? This cannot be undone.`)
    if (!ok) return
    try {
      await deleteTask(task.id)
      if (editingTask?.id === task.id) setEditingTask(null)
      toast('Task deleted.', { variant: 'success' })
    } catch {
      /* useTasks sets error */
    }
  }

  async function handleStatusChange(id, status) {
    if (!Object.values(TASK_STATUSES).includes(status)) return
    try {
      await updateTask(id, { status })
      if (editingTask?.id === id) {
        setEditingTask((t) => (t ? { ...t, status } : null))
      }
      toast('Status updated.', { variant: 'success' })
    } catch {
      /* useTasks sets error */
    }
  }

  function handleDragEnd(result) {
    reorderTasks(result)
  }

  function handleSortModeChange(value) {
    if (SORT_VALUES.has(value)) setSortMode(value)
  }

  return (
    <main
      id="main-content"
      className="flex-1 px-3 py-4 sm:px-4 sm:py-6 md:px-6 lg:px-8 lg:py-6"
      tabIndex={-1}
    >
      <div className="mx-auto max-w-4xl space-y-5 sm:space-y-6 lg:max-w-[90rem] lg:space-y-8">
        {error ? (
          <div
            role="alert"
            className={cn(
              'flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 shadow-sm sm:flex-row sm:items-center sm:justify-between',
              'dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-100',
            )}
          >
            <p className="min-w-0 flex-1 leading-relaxed">{error}</p>
            <button
              type="button"
              onClick={() => {
                void refetch()
                toast('Retrying…', { variant: 'info', duration: 2000 })
              }}
              disabled={loading}
              className={cn(
                'inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-red-800 px-4 py-2.5 text-sm font-medium text-white transition-colors',
                'hover:bg-red-900 disabled:opacity-50',
                'dark:bg-red-700 dark:hover:bg-red-600',
              )}
            >
              Retry
            </button>
          </div>
        ) : null}

        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-3">
            <span
              className={cn(
                'mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-md',
                'dark:bg-zinc-100 dark:text-zinc-900',
              )}
            >
              <ListTodo className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
                Tasks
              </h1>
              <p className="mt-1 max-w-prose text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                Search, filter, and sort your board. Drag cards to reorder — changes sync to the
                server.
              </p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-1 sm:items-end">
            {loading && tasks.length > 0 ? (
              <p className="text-xs text-zinc-500 dark:text-zinc-500">Refreshing…</p>
            ) : null}
            <p className="text-xs text-zinc-500 dark:text-zinc-500 sm:text-right sm:text-sm">
              {loading && tasks.length === 0
                ? 'Loading…'
                : tasks.length === 0
                  ? 'No tasks yet — add your first one below.'
                  : `${tasks.length} task${tasks.length === 1 ? '' : 's'} total`}
            </p>
          </div>
        </header>

        {!loading ? (
          <TaskToolbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            sortMode={sortMode}
            onSortModeChange={handleSortModeChange}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={clearFilters}
            resultCount={filteredCount}
            totalCount={tasks.length}
          />
        ) : null}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:items-start lg:gap-8 xl:gap-10">
          <div className="lg:col-span-2 lg:sticky lg:top-[4.5rem] xl:top-20">
            <TaskForm
              editingTask={editingTask}
              onSubmit={handleFormSubmit}
              onCancel={handleCancelEdit}
              disabled={busy}
            />
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Board
            </h2>

            {loading && tasks.length === 0 ? (
              <div
                className={cn(
                  'flex min-h-[12rem] flex-col items-center justify-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50/90 py-16',
                  'dark:border-zinc-800 dark:bg-zinc-900/50',
                )}
              >
                <span
                  className="h-10 w-10 animate-spin rounded-full border-2 border-violet-600 border-t-transparent dark:border-violet-400"
                  aria-hidden
                />
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  Loading tasks…
                </p>
              </div>
            ) : tasks.length === 0 ? (
              <div
                className={cn(
                  'rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/80 px-4 py-10 text-center transition-colors sm:px-6',
                  'dark:border-zinc-700 dark:bg-zinc-900/40',
                )}
              >
                <ListTodo
                  className="mx-auto h-12 w-12 text-zinc-300 dark:text-zinc-600"
                  aria-hidden
                />
                <p className="mt-4 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Nothing on the board yet
                </p>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">
                  Add a task with the form — it will appear in Pending on the server.
                </p>
              </div>
            ) : (
              <TaskKanbanBoard
                tasks={tasks}
                onDragEnd={handleDragEnd}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
                saving={saving}
                isTaskDimmed={(t) => !visiblePredicate(t)}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
