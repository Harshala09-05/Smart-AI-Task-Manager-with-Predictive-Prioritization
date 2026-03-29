import cors from 'cors'
import express from 'express'
import { aiRouter } from './routes/aiRoutes.js'
import { authRouter } from './routes/authRoutes.js'
import { taskRouter } from './routes/taskRoutes.js'
import { HttpError } from './utils/HttpError.js'

export function createApp() {
  const app = express()

  app.use(cors())
  app.use(express.json())

  app.get('/health', (req, res) => {
    res.json({ ok: true })
  })

  app.use('/auth', authRouter)
  app.use('/tasks', taskRouter)
  app.use('/ai', aiRouter)

  app.use((req, res) => {
    res.status(404).json({ message: 'Not found' })
  })

  app.use((err, req, res, next) => {
    if (err instanceof HttpError) {
      return res.status(err.statusCode).json({ message: err.message })
    }
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message)
      return res.status(400).json({ message: 'Validation failed', errors: messages })
    }
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid id or value' })
    }
    console.error(err)
    res.status(500).json({ message: 'Internal server error' })
  })

  return app
}
