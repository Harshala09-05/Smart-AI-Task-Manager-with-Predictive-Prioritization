import { Search, SlidersHorizontal } from '../icons.jsx'
import { cn } from '../../utils/cn.js'
import { SORT_MODES } from '../../utils/boardDnD.js'
import { STATUS_LABELS, TASK_STATUSES } from '../../utils/taskConstants.js'

const STATUS_FILTERS = [
  { value: 'all', label: 'All' },
  { value: TASK_STATUSES.PENDING, label: STATUS_LABELS[TASK_STATUSES.PENDING] },
  { value: TASK_STATUSES.IN_PROGRESS, label: STATUS_LABELS[TASK_STATUSES.IN_PROGRESS] },
  { value: TASK_STATUSES.COMPLETED, label: STATUS_LABELS[TASK_STATUSES.COMPLETED] },
]

const SORT_OPTIONS = [
  { value: SORT_MODES.MANUAL, label: 'Board order' },
  { value: SORT_MODES.DEADLINE_ASC, label: 'Deadline · soonest first' },
  { value: SORT_MODES.DEADLINE_DESC, label: 'Deadline · latest first' },
  { value: SORT_MODES.PRIORITY_DESC, label: 'Priority · high first' },
  { value: SORT_MODES.PRIORITY_ASC, label: 'Priority · low first' },
]

const shell = cn(
  'rounded-2xl border border-zinc-200/80 bg-white/70 p-3 shadow-sm backdrop-blur-md transition-colors',
  'dark:border-zinc-700/80 dark:bg-zinc-900/60',
)

export function TaskToolbar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sortMode,
  onSortModeChange,
  hasActiveFilters,
  onClearFilters,
  resultCount,
  totalCount,
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        'lg:flex-row lg:items-start lg:justify-between lg:gap-6',
      )}
    >
      <div className={cn(shell, 'flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center')}>
        <label className="relative flex min-h-11 min-w-0 flex-1 items-center">
          <Search
            className="pointer-events-none absolute left-3 h-5 w-5 text-zinc-400 dark:text-zinc-500"
            aria-hidden
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search title or description…"
            autoComplete="off"
            className={cn(
              'w-full rounded-xl border border-transparent bg-zinc-50/90 py-3 pl-10 pr-10 text-base text-zinc-900 shadow-inner transition-colors placeholder:text-zinc-400 sm:text-sm',
              'focus:border-violet-500/40 focus:outline-none focus:ring-2 focus:ring-violet-500/25',
              'dark:bg-zinc-800/80 dark:text-zinc-50 dark:placeholder:text-zinc-500',
            )}
            aria-label="Search tasks"
          />
          {searchQuery ? (
            <button
              type="button"
              className={cn(
                'absolute right-2 flex min-h-9 min-w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors',
                'hover:bg-zinc-200/80 hover:text-zinc-800 dark:hover:bg-zinc-700 dark:hover:text-zinc-200',
              )}
              aria-label="Clear search"
              onClick={() => onSearchChange('')}
            >
              <span className="text-lg leading-none">×</span>
            </button>
          ) : null}
        </label>

        <div
          className="flex shrink-0 flex-wrap gap-2 sm:justify-end"
          role="group"
          aria-label="Filter by status"
        >
          {STATUS_FILTERS.map(({ value, label }) => {
            const active = statusFilter === value
            return (
              <button
                key={value}
                type="button"
                onClick={() => onStatusFilterChange(value)}
                className={cn(
                  'min-h-10 rounded-full px-3.5 py-2 text-xs font-semibold uppercase tracking-wide transition-all duration-200 sm:text-[11px]',
                  active
                    ? 'bg-zinc-900 text-white shadow-md dark:bg-violet-600 dark:text-white'
                    : 'bg-zinc-100/90 text-zinc-600 hover:bg-zinc-200/90 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700',
                )}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>

      <div className={cn(shell, 'flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto lg:min-w-[14rem]')}>
        <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
          <SlidersHorizontal className="h-5 w-5 shrink-0" aria-hidden />
          <span className="text-xs font-semibold uppercase tracking-wide">Sort</span>
        </div>
        <label className="min-w-0 flex-1">
          <span className="sr-only">Sort tasks</span>
          <select
            value={sortMode}
            onChange={(e) => onSortModeChange(e.target.value)}
            className={cn(
              'min-h-11 w-full cursor-pointer rounded-xl border border-zinc-200/90 bg-zinc-50/90 px-3 py-2.5 text-sm font-medium text-zinc-900 shadow-inner transition-colors',
              'focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20',
              'dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100',
            )}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm',
          hasActiveFilters ? '' : 'lg:justify-end',
        )}
      >
        <span className="tabular-nums">
          Showing{' '}
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">{resultCount}</span> of{' '}
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">{totalCount}</span>
        </span>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onClearFilters}
            className={cn(
              'font-semibold text-violet-600 underline-offset-2 hover:underline dark:text-violet-400',
            )}
          >
            Clear filters
          </button>
        ) : null}
      </div>
    </div>
  )
}
