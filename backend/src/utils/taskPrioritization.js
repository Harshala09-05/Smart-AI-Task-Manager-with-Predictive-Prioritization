/**
 * Rule-based task prioritization (automatic on create).
 * High: urgent keywords, overdue, or deadline within NEAR_DAYS.
 * Medium: deadline between NEAR_DAYS and MEDIUM_MAX_DAYS from today.
 * Low: farther out.
 */

export const HIGH_PRIORITY_KEYWORDS = [
  'urgent',
  'important',
  'asap',
  'critical',
  'immediate',
  'priority',
  'rush',
]

/** Days until deadline (inclusive) treated as "near" → High */
const NEAR_DEADLINE_DAYS = 3

/** Up to this many days from today stays Medium (after near window) */
const MEDIUM_MAX_DAYS = 21

const MS_PER_DAY = 86_400_000

function startOfLocalDay(d) {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}

/**
 * @param {{ title?: string, description?: string, deadline: string | Date }} input
 * @returns {'low' | 'medium' | 'high'}
 */
export function computeTaskPriority({ title, description, deadline }) {
  const text = `${title ?? ''} ${description ?? ''}`.toLowerCase()
  const keywordHigh = HIGH_PRIORITY_KEYWORDS.some((kw) => text.includes(kw))
  if (keywordHigh) {
    return 'high'
  }

  const end = new Date(deadline)
  if (Number.isNaN(end.getTime())) {
    return 'medium'
  }

  const now = startOfLocalDay(new Date())
  const endDay = startOfLocalDay(end)
  const diffDays = Math.round((endDay.getTime() - now.getTime()) / MS_PER_DAY)

  if (diffDays < 0) {
    return 'high'
  }
  if (diffDays <= NEAR_DEADLINE_DAYS) {
    return 'high'
  }
  if (diffDays <= MEDIUM_MAX_DAYS) {
    return 'medium'
  }
  return 'low'
}
