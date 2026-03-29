const TITLE_MAX = 200
const DESC_MAX = 2000

function parseDateInput(value) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  const parts = trimmed.split('-')
  if (parts.length !== 3) return null
  const y = Number(parts[0])
  const m = Number(parts[1])
  const day = Number(parts[2])
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(day)) {
    return null
  }
  const d = new Date(y, m - 1, day)
  if (
    d.getFullYear() !== y ||
    d.getMonth() !== m - 1 ||
    d.getDate() !== day
  ) {
    return null
  }
  return d
}

function startOfToday() {
  const t = new Date()
  t.setHours(0, 0, 0, 0)
  return t
}

/**
 * @param {{ title: string, description: string, deadline: string }} fields
 * @param {{ mode?: 'create' | 'edit' }} options
 */
export function validateTask(fields, options = {}) {
  const { mode = 'create' } = options
  const errors = {}

  const title = typeof fields.title === 'string' ? fields.title.trim() : ''
  if (!title) {
    errors.title = 'Title is required.'
  } else if (title.length > TITLE_MAX) {
    errors.title = `Title must be at most ${TITLE_MAX} characters.`
  }

  const description =
    typeof fields.description === 'string' ? fields.description.trim() : ''
  if (description.length > DESC_MAX) {
    errors.description = `Description must be at most ${DESC_MAX} characters.`
  }

  const deadlineRaw =
    typeof fields.deadline === 'string' ? fields.deadline.trim() : ''
  if (!deadlineRaw) {
    errors.deadline = 'Deadline is required.'
  } else {
    const parsed = parseDateInput(deadlineRaw)
    if (!parsed) {
      errors.deadline = 'Enter a valid date.'
    } else if (mode === 'create') {
      const deadlineDay = new Date(parsed)
      deadlineDay.setHours(0, 0, 0, 0)
      if (deadlineDay < startOfToday()) {
        errors.deadline = 'Deadline cannot be in the past.'
      }
    }
  }

  return {
    errors,
    values: {
      title,
      description,
      deadline: deadlineRaw,
    },
    isValid: Object.keys(errors).length === 0,
  }
}
