import {
  CalendarDays,
  CheckCircle2,
  CircleDashed,
  GripVertical,
  Loader2,
  Pencil,
  Trash2,
} from '../icons.jsx'
import { cn } from '../../utils/cn.js'
import {
  PRIORITIES,
  PRIORITY_LABELS,
  STATUS_LABELS,
  TASK_STATUSES,
} from '../../utils/taskConstants.js'

const priorityStyles = {
  [PRIORITIES.LOW]:
    'bg-zinc-100 text-zinc-700 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-600',
  [PRIORITIES.MEDIUM]:
    'bg-sky-100 text-sky-900 ring-sky-200 dark:bg-sky-950/50 dark:text-sky-200 dark:ring-sky-800',
  [PRIORITIES.HIGH]:
    'bg-orange-100 text-orange-900 ring-orange-200 dark:bg-orange-950/50 dark:text-orange-200 dark:ring-orange-800',
}

const statusStyles = {
  [TASK_STATUSES.PENDING]: {
    badge:
      'bg-amber-100 text-amber-900 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-100 dark:ring-amber-800',
    Icon: CircleDashed,
  },
  [TASK_STATUSES.IN_PROGRESS]: {
    badge:
      'bg-violet-100 text-violet-900 ring-violet-200 dark:bg-violet-950/60 dark:text-violet-100 dark:ring-violet-800',
    Icon: Loader2,
  },
  [TASK_STATUSES.COMPLETED]: {
    badge:
      'bg-emerald-100 text-emerald-900 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-100 dark:ring-emerald-800',
    Icon: CheckCircle2,
  },
}

function formatDeadline(isoDate) {
  if (!isoDate) return '—'
  const parts = isoDate.split('-')
  if (parts.length !== 3) return isoDate
  const [y, m, d] = parts.map(Number)
  const date = new Date(y, m - 1, d)
  if (Number.isNaN(date.getTime())) return isoDate
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
  isDragging = false,
  disabled = false,
  dimmed = false,
}) {
  const cfg = statusStyles[task.status] ?? statusStyles[TASK_STATUSES.PENDING]
  const StatusIcon = cfg.Icon
  const pri = task.priority ?? PRIORITIES.MEDIUM
  const priStyle = priorityStyles[pri] ?? priorityStyles[PRIORITIES.MEDIUM]

  return (
    <article
      className={cn(
        'flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all duration-200 sm:flex-row sm:items-start sm:justify-between sm:gap-4 sm:p-5',
        'dark:border-zinc-800 dark:bg-zinc-900/80',
        isDragging && 'opacity-95',
        dimmed && 'pointer-events-none scale-[0.99] opacity-40 grayscale-[0.35]',
      )}
    >
      <div className="flex min-w-0 flex-1 gap-2 sm:gap-3">
        <span
          className={cn(
            'mt-0.5 flex min-h-11 min-w-11 shrink-0 cursor-grab touch-none select-none items-center justify-center self-start rounded-lg border border-transparent text-zinc-400 active:cursor-grabbing sm:h-9 sm:w-9 sm:min-h-9 sm:min-w-9',
            'dark:text-zinc-500',
          )}
          aria-hidden
        >
          <GripVertical className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1 space-y-3">
        <div className="flex flex-wrap items-start gap-2">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset',
              cfg.badge,
            )}
          >
            <StatusIcon
              className={cn(
                'h-3.5 w-3.5 shrink-0',
                task.status === TASK_STATUSES.IN_PROGRESS && 'animate-spin',
              )}
              aria-hidden
            />
            {STATUS_LABELS[task.status]}
          </span>
          <span
            className={cn(
              'inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset',
              priStyle,
            )}
          >
            {PRIORITY_LABELS[pri]} priority
          </span>
        </div>

        <h3 className="text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-50 sm:text-lg">
          {task.title}
        </h3>

        {task.description ? (
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {task.description}
          </p>
        ) : (
          <p className="text-sm italic text-zinc-400 dark:text-zinc-500">No description</p>
        )}

        <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          <CalendarDays className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-500" aria-hidden />
          <span className="font-medium text-zinc-700 dark:text-zinc-300">Deadline:</span>
          <time dateTime={task.deadline}>{formatDeadline(task.deadline)}</time>
        </div>

        <div className="w-full max-w-full sm:max-w-xs">
          <label htmlFor={`status-${task.id}`} className="sr-only">
            Change status for {task.title}
          </label>
          <select
            id={`status-${task.id}`}
            value={task.status}
            disabled={disabled}
            onChange={(e) => onStatusChange(task.id, e.target.value)}
            className={cn(
              'min-h-11 w-full cursor-pointer rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-base font-medium text-zinc-800 transition-colors sm:py-2 sm:text-sm',
              'focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20',
              'disabled:cursor-not-allowed disabled:opacity-50',
              'dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200',
            )}
          >
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        </div>
      </div>

      <div className="flex w-full shrink-0 gap-2 sm:w-auto sm:flex-col sm:pt-1">
        <button
          type="button"
          disabled={disabled}
          onClick={() => onEdit(task)}
          className={cn(
            'inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 transition-colors active:bg-zinc-100 sm:flex-none sm:px-3 sm:py-2.5',
            'hover:bg-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500',
            'disabled:pointer-events-none disabled:opacity-50',
            'dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800',
          )}
          aria-label={`Edit ${task.title}`}
        >
          <Pencil className="h-4 w-4 shrink-0" aria-hidden />
          <span className="sm:hidden">Edit</span>
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => onDelete(task)}
          className={cn(
            'inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-medium text-red-700 transition-colors active:bg-red-50 sm:flex-none sm:px-3 sm:py-2.5',
            'hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500',
            'disabled:pointer-events-none disabled:opacity-50',
            'dark:border-red-900/60 dark:bg-zinc-900 dark:text-red-400 dark:hover:bg-red-950/40',
          )}
          aria-label={`Delete ${task.title}`}
        >
          <Trash2 className="h-4 w-4 shrink-0" aria-hidden />
          <span className="sm:hidden">Delete</span>
        </button>
      </div>
    </article>
  )
}
