import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { api, configureApiAuth, getErrorMessage } from '../services/api.js'
import { AuthContext } from './auth-context.js'

const STORAGE_KEY = 'task_manager_token'

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => localStorage.getItem(STORAGE_KEY))
  const [user, setUser] = useState(null)
  const [bootstrapping, setBootstrapping] = useState(Boolean(token))
  const [authError, setAuthError] = useState(null)

  const logoutRef = useRef(() => {})

  const setToken = useCallback((next) => {
    if (next) {
      localStorage.setItem(STORAGE_KEY, next)
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
    setTokenState(next)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    setAuthError(null)
  }, [setToken])

  logoutRef.current = logout

  useEffect(() => {
    configureApiAuth({
      getToken: () => token,
      onUnauthorized: () => {
        logoutRef.current()
      },
    })
  }, [token])

  useEffect(() => {
    let cancelled = false
    async function bootstrap() {
      if (!token) {
        setUser(null)
        setBootstrapping(false)
        return
      }
      setBootstrapping(true)
      try {
        const { data } = await api.get('/auth/me')
        if (cancelled) return
        setUser(data.user ?? null)
        setAuthError(null)
      } catch {
        if (cancelled) return
        setUser(null)
        setToken(null)
        setAuthError(null)
      } finally {
        if (!cancelled) setBootstrapping(false)
      }
    }
    void bootstrap()
    return () => {
      cancelled = true
    }
  }, [token, setToken])

  const login = useCallback(
    async ({ email, password }) => {
      setAuthError(null)
      try {
        const { data } = await api.post('/auth/login', { email, password })
        const nextToken = data.token
        const nextUser = data.user
        if (!nextToken || !nextUser) {
          throw new Error('Invalid response from server')
        }
        setToken(nextToken)
        setUser(nextUser)
      } catch (e) {
        const msg = getErrorMessage(e)
        setAuthError(msg)
        throw new Error(msg)
      }
    },
    [setToken],
  )

  const register = useCallback(
    async ({ email, password }) => {
      setAuthError(null)
      try {
        const { data } = await api.post('/auth/register', { email, password })
        const nextToken = data.token
        const nextUser = data.user
        if (!nextToken || !nextUser) {
          throw new Error('Invalid response from server')
        }
        setToken(nextToken)
        setUser(nextUser)
      } catch (e) {
        const msg = getErrorMessage(e)
        setAuthError(msg)
        throw new Error(msg)
      }
    },
    [setToken],
  )

  const value = useMemo(
    () => ({
      token,
      user,
      bootstrapping,
      authError,
      setAuthError,
      login,
      register,
      logout,
    }),
    [token, user, bootstrapping, authError, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
