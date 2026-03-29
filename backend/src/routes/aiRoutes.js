import { Router } from 'express'
import { prioritizeTask } from '../controllers/aiController.js'
import { requireAuth } from '../middleware/auth.js'

export const aiRouter = Router()

aiRouter.post('/prioritize', requireAuth, prioritizeTask)
