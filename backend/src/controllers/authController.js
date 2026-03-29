import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import { User } from '../models/User.js'
import { signToken } from '../middleware/auth.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function register(req, res, next) {
  try {
    const { email: rawEmail, password } = req.body ?? {}
    const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : ''

    if (!email || !EMAIL_RE.test(email)) {
      return res.status(400).json({ message: 'Valid email is required' })
    }
    if (typeof password !== 'string' || password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' })
    }

    const existing = await User.findOne({ email }).lean()
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await User.create({ email, passwordHash })
    const id = user._id.toString()
    const token = signToken({ sub: id, email: user.email })

    res.status(201).json({
      token,
      user: { id, email: user.email },
    })
  } catch (err) {
    if (err?.code === 11000) {
      return res.status(409).json({ message: 'An account with this email already exists' })
    }
    next(err)
  }
}

export async function login(req, res, next) {
  try {
    const { email: rawEmail, password } = req.body ?? {}
    const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : ''

    if (!email || !password || typeof password !== 'string') {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const user = await User.findOne({ email }).select('+passwordHash').lean()
    if (!user?.passwordHash) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const ok = await bcrypt.compare(password, user.passwordHash)
    if (!ok) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const id =
      user._id instanceof mongoose.Types.ObjectId ? user._id.toString() : String(user._id)
    const token = signToken({ sub: id, email: user.email })

    res.json({
      token,
      user: { id, email: user.email },
    })
  } catch (err) {
    next(err)
  }
}

export async function getMe(req, res, next) {
  try {
    const user = await User.findById(req.user.id).select('email').lean()
    if (!user) {
      return res.status(401).json({ message: 'Account not found' })
    }
    res.json({
      user: {
        id: user._id.toString(),
        email: user.email,
      },
    })
  } catch (err) {
    next(err)
  }
}
