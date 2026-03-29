import { getAiPriority } from '../services/openaiPrioritize.js'

export async function prioritizeTask(req, res, next) {
  try {
    const { title, description, deadline } = req.body ?? {}

    if (title == null || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' })
    }

    if (deadline == null || deadline === '') {
      return res.status(400).json({ message: 'Deadline is required' })
    }

    const deadlineDate = new Date(deadline)
    if (Number.isNaN(deadlineDate.getTime())) {
      return res.status(400).json({ message: 'Deadline must be a valid date' })
    }

    const desc =
      description == null
        ? ''
        : typeof description === 'string'
          ? description
          : String(description)

    const priority = await getAiPriority({
      title: title.trim(),
      description: desc.trim(),
      deadline: deadlineDate.toISOString(),
    })

    const label =
      priority === 'high' ? 'High' : priority === 'medium' ? 'Medium' : 'Low'

    res.json({
      priority,
      label,
    })
  } catch (err) {
    next(err)
  }
}
