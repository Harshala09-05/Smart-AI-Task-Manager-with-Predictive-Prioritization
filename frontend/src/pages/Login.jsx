import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogIn, Moon, Sun } from '../components/icons.jsx'
import { useToast } from '../context/ToastProvider.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useTheme } from '../hooks/useTheme.js'
import { cn } from '../utils/cn.js'

export function Login() {
  const navigate = useNavigate()
  const { login, register, authError, setAuthError } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { toast } = useToast()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const isDark = theme === 'dark'

  async function handleSubmit(e) {
    e.preventDefault()
    setAuthError(null)
    setSubmitting(true)
    try {
      if (mode === 'login') {
        await login({ email, password })
        toast('Welcome back — your tasks are ready.', { variant: 'success' })
      } else {
        await register({ email, password })
        toast('Account created. You are signed in.', { variant: 'success' })
      }
      navigate('/dashboard', { replace: true })
    } catch {
      /* surfaced via authError or axios */
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className={cn(
        'relative flex min-h-dvh flex-col bg-zinc-100 text-zinc-900',
        'dark:bg-zinc-950 dark:text-zinc-50',
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div
          className={cn(
            'absolute -left-1/4 top-0 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl',
            isDark ? 'bg-violet-600/30' : 'bg-violet-400/50',
          )}
        />
        <div
          className={cn(
            'absolute -right-1/4 bottom-0 h-[24rem] w-[24rem] rounded-full opacity-35 blur-3xl',
            isDark ? 'bg-fuchsia-600/25' : 'bg-fuchsia-400/40',
          )}
        />
        <div
          className={cn(
            'absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full opacity-20 blur-2xl',
            isDark ? 'bg-sky-500/30' : 'bg-sky-400/50',
          )}
        />
      </div>

      <header className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-lg',
              'dark:bg-white dark:text-zinc-900',
            )}
          >
            <LogIn className="h-5 w-5" aria-hidden />
          </span>
          <span className="text-lg font-semibold tracking-tight">Task Studio</span>
        </div>
        <button
          type="button"
          className={cn(
            'inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-zinc-200/80 bg-white/80 text-zinc-700 shadow-sm backdrop-blur-sm transition-colors',
            'hover:bg-white dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:bg-zinc-800',
          )}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={toggleTheme}
        >
          {isDark ? (
            <Sun className="h-5 w-5" aria-hidden />
          ) : (
            <Moon className="h-5 w-5" aria-hidden />
          )}
        </button>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pb-16 pt-4 sm:px-6">
        <div
          className={cn(
            'w-full max-w-md rounded-3xl border border-white/20 bg-white/75 p-6 shadow-2xl shadow-violet-500/10 backdrop-blur-xl sm:p-8',
            'dark:border-zinc-700/60 dark:bg-zinc-900/75 dark:shadow-black/40',
          )}
        >
          <div className="mb-6 flex rounded-2xl bg-zinc-100/80 p-1 dark:bg-zinc-800/80">
            {[
              { id: 'login', label: 'Sign in' },
              { id: 'register', label: 'Create account' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMode(tab.id)
                  setAuthError(null)
                }}
                className={cn(
                  'min-h-11 flex-1 rounded-xl px-3 text-sm font-semibold transition-all duration-200',
                  mode === tab.id
                    ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {mode === 'login' ? 'Sign in to continue' : 'Create your workspace'}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {mode === 'login'
              ? 'Use your email and password. Tasks stay synced per account.'
              : 'Choose an email and a password (min. 8 characters).'}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {authError ? (
              <div
                role="alert"
                className={cn(
                  'rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-900',
                  'dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-100',
                )}
              >
                {authError}
              </div>
            ) : null}

            <div>
              <label
                htmlFor="auth-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
              >
                Email
              </label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={cn(
                  'min-h-12 w-full rounded-xl border border-zinc-200 bg-white/90 px-3 py-3 text-base text-zinc-900 shadow-inner transition-colors',
                  'placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/25 sm:text-sm',
                  'dark:border-zinc-600 dark:bg-zinc-800/90 dark:text-zinc-50',
                )}
                placeholder="you@company.com"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
              >
                Password
              </label>
              <input
                id="auth-password"
                name="password"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
                minLength={mode === 'register' ? 8 : undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={cn(
                  'min-h-12 w-full rounded-xl border border-zinc-200 bg-white/90 px-3 py-3 text-base text-zinc-900 shadow-inner transition-colors',
                  'placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/25 sm:text-sm',
                  'dark:border-zinc-600 dark:bg-zinc-800/90 dark:text-zinc-50',
                )}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={cn(
                'flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all',
                'hover:from-violet-500 hover:to-fuchsia-500 hover:shadow-violet-500/35',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500',
                'disabled:cursor-wait disabled:opacity-80',
              )}
            >
              {submitting ? (
                <>
                  <span
                    className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-white/70 border-t-transparent"
                    aria-hidden
                  />
                  Please wait…
                </>
              ) : mode === 'login' ? (
                'Sign in'
              ) : (
                'Create account'
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
