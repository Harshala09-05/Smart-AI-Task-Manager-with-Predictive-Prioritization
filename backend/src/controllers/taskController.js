import mongoose from 'mongoose'
import { Task } from '../models/Task.js'
import { computeTaskPriority } from '../utils/taskPrioritization.js'

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id)
}

function pickTaskUpdate(body) {
  const allowed = ['title', 'description', 'deadline', 'status', 'priority', 'order']
  const out = {}
  for (const key of allowed) {
    if (body[key] !== undefined) out[key] = body[key]
  }
  return out
}

export async function createTask(req, res, next) {
  try {
    const { title, description, deadline, status, order } = req.body ?? {}
    const priority = computeTaskPriority({ title, description, deadline })
    const task = await Task.create({
      user: req.user.id,
      title,
      description,
      deadline,
      priority,
      ...(status !== undefined ? { status } : {}),
      ...(order !== undefined ? { order } : {}),
    })
    res.status(201).json(task)
  } catch (err) {
    next(err)
  }
}

export async function getTasks(req, res, next) {
  try {
    const tasks = await Task.find({ user: req.user.id })
      .sort({ status: 1, order: 1, createdAt: 1 })
      .lean()
    res.json(tasks)
  } catch (err) {
    next(err)
  }
}

export async function updateTask(req, res, next) {
  try {
    const { id } = req.params
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid task id' })
    }

    const update = pickTaskUpdate(req.body ?? {})
    if (Object.keys(update).length === 0) {
      return res.status(400).json({ message: 'No valid fields to update' })
    }

    const task = await Task.findOneAndUpdate({ _id: id, user: req.user.id }, update, {
      new: true,
      runValidators: true,
    }).lean()

    if (!task) {
      return res.status(404).json({ message: 'Task not found' })
    }

    res.json(task)
  } catch (err) {
    next(err)
  }
}

export async function deleteTask(req, res, next) {
  try {
    const { id } = req.params
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid task id' })
    }

    const task = await Task.findOneAndDelete({ _id: id, user: req.user.id }).lean()
    if (!task) {
      return res.status(404).json({ message: 'Task not found' })
    }

    res.status(204).send()
  } catch (err) {
    next(err)
  }
}
