import { useEffect, useState } from 'react'
import { ClipboardList, Plus, Save, X } from '../icons.jsx'
import { cn } from '../../utils/cn.js'
import { validateTask } from '../../utils/validateTask.js'
import {
  PRIORITIES,
  PRIORITY_LABELS,
  PRIORITY_ORDER,
  STATUS_LABELS,
  STATUS_ORDER,
  TASK_STATUSES,
} from '../../utils/taskConstants.js'

const inputClass = cn(
  'min-h-11 w-full rounded-xl border border-zinc-200 bg-white px-3 py-3 text-base shadow-sm transition-colors sm:py-2.5 sm:text-sm',
  'text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20',
  'dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500',
)

const labelClass =
  'mb-1.5 block text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400'

export function TaskForm({ editingTask, onSubmit, onCancel, disabled = false }) {
  const isEdit = Boolean(editingTask)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [deadline, setDeadline] = useState('')
  const [priority, setPriority] = useState(PRIORITIES.MEDIUM)
  const [status, setStatus] = useState(TASK_STATUSES.PENDING)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setDescription(editingTask.description)
      setDeadline(editingTask.deadline)
      setPriority(editingTask.priority ?? PRIORITIES.MEDIUM)
      setStatus(editingTask.status)
    } else {
      setTitle('')
      setDescription('')
      setDeadline('')
      setPriority(PRIORITIES.MEDIUM)
      setStatus(TASK_STATUSES.PENDING)
    }
    setErrors({})
    setTouched({})
  }, [editingTask])

  async function handleSubmit(e) {
    e.preventDefault()
    if (disabled) return
    setTouched({ title: true, description: true, deadline: true })
    const { errors: nextErrors, values, isValid } = validateTask(
      { title, description, deadline },
      { mode: isEdit ? 'edit' : 'create' },
    )
    setErrors(nextErrors)
    if (!isValid) return

    try {
      if (isEdit) {
        await onSubmit({
          id: editingTask.id,
          title: values.title,
          description: values.description,
          deadline: values.deadline,
          priority,
          status,
        })
      } else {
        await onSubmit({
          title: values.title,
          description: values.description,
          deadline: values.deadline,
        })
      }
      if (!isEdit) {
        setTitle('')
        setDescription('')
        setDeadline('')
        setPriority(PRIORITIES.MEDIUM)
        setTouched({})
        setErrors({})
      }
    } catch {
      /* parent surfaces API error */
    }
  }

  function handleCancel() {
    onCancel?.()
  }

  return (
    <section
      className={cn(
        'rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm transition-colors sm:p-4 md:p-6',
        'dark:border-zinc-800 dark:bg-zinc-900/80',
      )}
      aria-labelledby="task-form-heading"
    >
      <div className="mb-4 flex items-center gap-2 sm:mb-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
          <ClipboardList className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <h2
            id="task-form-heading"
            className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            {isEdit ? 'Edit task' : 'Add task'}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
            {isEdit
              ? 'Update details and status, then save.'
              : 'New tasks start as Pending. Set a clear title and deadline.'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
        <div>
          <label htmlFor="task-title" className={labelClass}>
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="task-title"
            name="title"
            type="text"
            autoComplete="off"
            maxLength={220}
            disabled={disabled}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, title: true }))}
            className={cn(
              inputClass,
              'disabled:cursor-not-allowed disabled:opacity-60',
              touched.title && errors.title && 'border-red-400 focus:border-red-500 focus:ring-red-500/20',
            )}
            placeholder="e.g. Ship quarterly report"
            aria-invalid={Boolean(touched.title && errors.title)}
            aria-describedby={touched.title && errors.title ? 'task-title-error' : undefined}
          />
          {touched.title && errors.title ? (
            <p id="task-title-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
              {errors.title}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="task-description" className={labelClass}>
            Description
          </label>
          <textarea
            id="task-description"
            name="description"
            rows={3}
            maxLength={2100}
            disabled={disabled}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, description: true }))}
            className={cn(
              inputClass,
              'min-h-[5.5rem] resize-y disabled:cursor-not-allowed disabled:opacity-60',
              touched.description && errors.description && 'border-red-400 focus:border-red-500 focus:ring-red-500/20',
            )}
            placeholder="Optional context, links, or acceptance criteria"
            aria-invalid={Boolean(touched.description && errors.description)}
            aria-describedby={
              touched.description && errors.description ? 'task-desc-error' : undefined
            }
          />
          {touched.description && errors.description ? (
            <p id="task-desc-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
              {errors.description}
            </p>
          ) : null}
        </div>

        <div
          className={cn(
            'grid grid-cols-1 gap-4',
            isEdit ? 'md:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2',
          )}
        >
          <div>
            <label htmlFor="task-deadline" className={labelClass}>
              Deadline <span className="text-red-500">*</span>
            </label>
            <input
              id="task-deadline"
              name="deadline"
              type="date"
              disabled={disabled}
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, deadline: true }))}
              className={cn(
                inputClass,
                'disabled:cursor-not-allowed disabled:opacity-60',
                touched.deadline && errors.deadline && 'border-red-400 focus:border-red-500 focus:ring-red-500/20',
              )}
              aria-invalid={Boolean(touched.deadline && errors.deadline)}
              aria-describedby={
                touched.deadline && errors.deadline ? 'task-deadline-error' : undefined
              }
            />
            {touched.deadline && errors.deadline ? (
              <p
                id="task-deadline-error"
                className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                role="alert"
              >
                {errors.deadline}
              </p>
            ) : null}
          </div>

          {isEdit ? (
            <div>
              <label htmlFor="task-priority" className={labelClass}>
                Priority
              </label>
              <select
                id="task-priority"
                name="priority"
                value={priority}
                disabled={disabled}
                onChange={(e) => setPriority(e.target.value)}
                className={cn(inputClass, 'cursor-pointer disabled:cursor-not-allowed disabled:opacity-60')}
              >
                {PRIORITY_ORDER.map((key) => (
                  <option key={key} value={key}>
                    {PRIORITY_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div
              className={cn(
                'flex flex-col justify-center rounded-xl border border-dashed border-zinc-200 bg-zinc-50/80 px-3 py-3 sm:min-h-[2.75rem]',
                'dark:border-zinc-700 dark:bg-zinc-900/40',
              )}
            >
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Auto priority
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Set from deadline (soon = higher) and keywords like &quot;urgent&quot; or
                &quot;important&quot; in title or description.
              </p>
            </div>
          )}

          {isEdit ? (
            <div>
              <label htmlFor="task-status" className={labelClass}>
                Status
              </label>
              <select
                id="task-status"
                name="status"
                value={status}
                disabled={disabled}
                onChange={(e) => setStatus(e.target.value)}
                className={cn(inputClass, 'cursor-pointer disabled:cursor-not-allowed disabled:opacity-60')}
              >
                {STATUS_ORDER.map((key) => (
                  <option key={key} value={key}>
                    {STATUS_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end sm:gap-3">
          {isEdit ? (
            <button
              type="button"
              disabled={disabled}
              onClick={handleCancel}
              className={cn(
                'inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 px-4 text-sm font-medium text-zinc-700 transition-colors',
                'hover:bg-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500',
                'disabled:pointer-events-none disabled:opacity-50',
                'dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800',
              )}
            >
              <X className="h-4 w-4 shrink-0" aria-hidden />
              Cancel
            </button>
          ) : null}
          <button
            type="submit"
            disabled={disabled}
            className={cn(
              'inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 text-sm font-medium text-white shadow-sm transition-colors',
              'hover:bg-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500',
              'disabled:cursor-wait disabled:opacity-80',
              'dark:bg-violet-600 dark:hover:bg-violet-500',
            )}
          >
            {disabled ? (
              <>
                <span
                  className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-white/70 border-t-transparent"
                  aria-hidden
                />
                Saving…
              </>
            ) : isEdit ? (
              <>
                <Save className="h-4 w-4 shrink-0" aria-hidden />
                Save changes
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 shrink-0" aria-hidden />
                Add task
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  )
}
