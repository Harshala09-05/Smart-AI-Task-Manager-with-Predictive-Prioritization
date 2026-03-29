import { Link } from 'react-router-dom'
import { LogOut, Moon, Sun } from '../components/icons.jsx'
import { useToast } from '../context/ToastProvider.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useTheme } from '../hooks/useTheme.js'
import { cn } from '../utils/cn.js'

export function Settings() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { toast } = useToast()
  const isDark = theme === 'dark'

  function handleLogout() {
    logout()
    toast('Signed out. See you next time.', { variant: 'info' })
  }

  return (
    <main
      id="main-content"
      className="flex-1 px-3 py-4 sm:px-4 sm:py-6 md:px-6 lg:px-8 lg:py-6"
      tabIndex={-1}
    >
      <div className="mx-auto max-w-2xl space-y-8">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
            Settings
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            Account and appearance. Task data is managed on the Tasks page.
          </p>
        </header>

        <section
          className={cn(
            'rounded-2xl border border-zinc-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm sm:p-6',
            'dark:border-zinc-800 dark:bg-zinc-900/70',
          )}
          aria-labelledby="settings-account-heading"
        >
          <h2
            id="settings-account-heading"
            className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
          >
            Account
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Signed in as
          </p>
          <p className="mt-2 break-all text-base font-medium text-zinc-900 dark:text-zinc-50">
            {user?.email ?? '—'}
          </p>
          <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-500">
            Password changes are not available in this demo. Use a unique password you do not reuse
            elsewhere.
          </p>
        </section>

        <section
          className={cn(
            'rounded-2xl border border-zinc-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm sm:p-6',
            'dark:border-zinc-800 dark:bg-zinc-900/70',
          )}
          aria-labelledby="settings-appearance-heading"
        >
          <h2
            id="settings-appearance-heading"
            className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
          >
            Appearance
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Choose light or dark theme. Preference is saved on this device.
          </p>
          <button
            type="button"
            onClick={toggleTheme}
            className={cn(
              'mt-4 flex min-h-12 w-full max-w-xs items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm font-semibold text-zinc-800 transition-colors',
              'hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500',
              'dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700',
            )}
            aria-pressed={isDark}
          >
            {isDark ? (
              <>
                <Sun className="h-5 w-5 shrink-0" aria-hidden />
                Use light mode
              </>
            ) : (
              <>
                <Moon className="h-5 w-5 shrink-0" aria-hidden />
                Use dark mode
              </>
            )}
          </button>
        </section>

        <section
          className={cn(
            'rounded-2xl border border-zinc-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm sm:p-6',
            'dark:border-zinc-800 dark:bg-zinc-900/70',
          )}
          aria-labelledby="settings-workspace-heading"
        >
          <h2
            id="settings-workspace-heading"
            className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
          >
            Workspace
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Jump back to your overview or task board.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              to="/dashboard"
              className={cn(
                'inline-flex min-h-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm font-medium text-zinc-800 transition-colors',
                'hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700',
              )}
            >
              Dashboard
            </Link>
            <Link
              to="/tasks"
              className={cn(
                'inline-flex min-h-11 items-center justify-center rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-violet-500',
              )}
            >
              Tasks
            </Link>
          </div>
        </section>

        <section
          className={cn(
            'rounded-2xl border border-red-200/80 bg-red-50/50 p-5 dark:border-red-900/40 dark:bg-red-950/20',
          )}
          aria-labelledby="settings-session-heading"
        >
          <h2
            id="settings-session-heading"
            className="text-sm font-semibold uppercase tracking-wide text-red-800 dark:text-red-300"
          >
            Session
          </h2>
          <p className="mt-2 text-sm text-red-900/80 dark:text-red-200/80">
            Sign out on this device. You will need to sign in again to access your tasks.
          </p>
          <button
            type="button"
            onClick={handleLogout}
            className={cn(
              'mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-red-300 bg-white px-4 text-sm font-semibold text-red-800 transition-colors',
              'hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500',
              'dark:border-red-800 dark:bg-red-950/50 dark:text-red-200 dark:hover:bg-red-950/80',
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden />
            Sign out
          </button>
        </section>
      </div>
    </main>
  )
}
