import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ListTodo } from '../components/icons.jsx'
import { api, getErrorMessage } from '../services/api.js'
import { STATUS_LABELS, STATUS_ORDER, TASK_STATUSES } from '../utils/taskConstants.js'
import { cn } from '../utils/cn.js'

const accent = {
  [TASK_STATUSES.PENDING]: 'border-amber-400/80 bg-amber-50/90 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100',
  [TASK_STATUSES.IN_PROGRESS]:
    'border-violet-400/80 bg-violet-50/90 text-violet-950 dark:bg-violet-950/40 dark:text-violet-100',
  [TASK_STATUSES.COMPLETED]:
    'border-emerald-400/80 bg-emerald-50/90 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100',
}

export function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const { data } = await api.get('/tasks')
        if (!cancelled) setTasks(Array.isArray(data) ? data : [])
      } catch (e) {
        if (!cancelled) setError(getErrorMessage(e))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [])

  const counts = useMemo(() => {
    const map = { pending: 0, in_progress: 0, completed: 0 }
    for (const t of tasks) {
      if (map[t.status] !== undefined) map[t.status] += 1
    }
    return map
  }, [tasks])

  const upcoming = useMemo(() => {
    const now = Date.now()
    return [...tasks]
      .filter((t) => t.status !== TASK_STATUSES.COMPLETED && t.deadline)
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
      .slice(0, 5)
  }, [tasks])

  function formatDeadline(raw) {
    if (!raw) return '—'
    const d = new Date(raw)
    if (Number.isNaN(d.getTime())) return String(raw)
    return d.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <main
      id="main-content"
      className="flex-1 px-3 py-4 sm:px-4 sm:py-6 md:px-6 lg:px-8 lg:py-6"
      tabIndex={-1}
    >
      <div className="mx-auto max-w-4xl space-y-8 lg:max-w-5xl">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
              Dashboard
            </h1>
            <p className="mt-1 max-w-prose text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              Snapshot of your board. Open Tasks to search, filter, and drag cards.
            </p>
          </div>
          <Link
            to="/tasks"
            className={cn(
              'inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white shadow-md transition-colors',
              'hover:bg-violet-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500',
              'dark:bg-violet-600 dark:hover:bg-violet-500',
            )}
          >
            <ListTodo className="h-4 w-4" aria-hidden />
            Go to tasks
          </Link>
        </header>

        {error ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-100"
          >
            {error}
          </div>
        ) : null}

        <section aria-label="Task counts">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            By status
          </h2>
          {loading ? (
            <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white/60 px-4 py-6 dark:border-zinc-800 dark:bg-zinc-900/50">
              <span
                className="h-8 w-8 animate-spin rounded-full border-2 border-violet-600 border-t-transparent dark:border-violet-400"
                aria-hidden
              />
              <span className="text-sm text-zinc-600 dark:text-zinc-400">Loading overview…</span>
            </div>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-3">
              {STATUS_ORDER.map((status) => (
                <li
                  key={status}
                  className={cn(
                    'rounded-2xl border-2 p-4 shadow-sm transition-colors',
                    accent[status] ?? 'border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50',
                  )}
                >
                  <p className="text-xs font-semibold uppercase tracking-wide opacity-90">
                    {STATUS_LABELS[status]}
                  </p>
                  <p className="mt-2 text-3xl font-bold tabular-nums">{counts[status] ?? 0}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        {!loading && (
          <section aria-label="Upcoming deadlines">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Next deadlines (not completed)
            </h2>
            {upcoming.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/80 px-4 py-8 text-center text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900/40 dark:text-zinc-400">
                No upcoming items. Add tasks from the board.
              </p>
            ) : (
              <ul className="space-y-2">
                {upcoming.map((t) => (
                  <li
                    key={String(t._id ?? t.id)}
                    className={cn(
                      'flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm shadow-sm',
                      'dark:border-zinc-800 dark:bg-zinc-900/80',
                    )}
                  >
                    <span className="min-w-0 font-medium text-zinc-900 dark:text-zinc-100">
                      {t.title}
                    </span>
                    <time
                      className="shrink-0 text-xs font-medium text-zinc-500 dark:text-zinc-400"
                      dateTime={t.deadline ? new Date(t.deadline).toISOString() : undefined}
                    >
                      {formatDeadline(t.deadline)}
                    </time>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </div>
    </main>
  )
}
