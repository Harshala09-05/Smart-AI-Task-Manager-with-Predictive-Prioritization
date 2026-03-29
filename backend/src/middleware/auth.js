import jwt from 'jsonwebtoken'

/** Only used when NODE_ENV is not production and JWT_SECRET is missing/invalid. */
const DEV_FALLBACK_JWT_SECRET =
  'dev-only-task-manager-jwt-secret-do-not-use-in-production'

let warnedAboutDevSecret = false

function getJwtSecret() {
  const raw = process.env.JWT_SECRET
  const s = typeof raw === 'string' ? raw.trim() : ''
  const isProd = process.env.NODE_ENV === 'production'

  if (s.length >= 16) {
    return s
  }

  if (isProd) {
    throw new Error(
      'JWT_SECRET must be set in .env with at least 16 characters (production)',
    )
  }

  if (!warnedAboutDevSecret) {
    warnedAboutDevSecret = true
    console.warn(
      '\n[auth] JWT_SECRET is missing or shorter than 16 characters.\n' +
        '    Using a fixed development default so the API can run.\n' +
        '    Add JWT_SECRET (16+ chars) to backend/.env for real secrets.\n',
    )
  }

  return DEV_FALLBACK_JWT_SECRET
}

export function signToken(payload) {
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d'
  return jwt.sign(payload, getJwtSecret(), { expiresIn })
}

export function requireAuth(req, res, next) {
  try {
    getJwtSecret()
  } catch (e) {
    console.error(e.message)
    return res.status(500).json({ message: 'Server auth is not configured' })
  }

  const raw = req.headers.authorization
  const token = raw?.startsWith('Bearer ') ? raw.slice(7).trim() : null
  if (!token) {
    return res.status(401).json({ message: 'Authentication required' })
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret())
    const sub = decoded.sub
    if (!sub || typeof sub !== 'string') {
      return res.status(401).json({ message: 'Invalid token' })
    }
    req.user = {
      id: sub,
      email: typeof decoded.email === 'string' ? decoded.email : undefined,
    }
    next()
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}
