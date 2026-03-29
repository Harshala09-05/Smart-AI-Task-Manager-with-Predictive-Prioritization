import { Router } from 'express'
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from '../controllers/taskController.js'
import { requireAuth } from '../middleware/auth.js'

export const taskRouter = Router()

taskRouter.use(requireAuth)

taskRouter.post('/', createTask)
taskRouter.get('/', getTasks)
taskRouter.put('/:id', updateTask)
taskRouter.delete('/:id', deleteTask)
