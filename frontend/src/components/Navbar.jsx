import { LogOut } from './icons.jsx'
import { useToast } from '../context/ToastProvider.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useSidebar } from '../hooks/useSidebar.js'
import { useTheme } from '../hooks/useTheme.js'
import { cn } from '../utils/cn.js'

const navBtnBase = cn(
  'inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl text-zinc-700 transition-colors duration-200 ease-out',
  'active:bg-zinc-200/80 hover:bg-zinc-100',
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500',
  'dark:text-zinc-200 dark:active:bg-zinc-800 dark:hover:bg-zinc-800',
)

export function Navbar() {
  const { user, logout } = useAuth()
  const { toast } = useToast()
  const { mobileOpen, collapsed, toggleMobile, toggleCollapsed } = useSidebar()
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  function handleLogout() {
    logout()
    toast('Signed out. See you next time.', { variant: 'info' })
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 flex min-h-14 shrink-0 items-center gap-1 border-b border-zinc-200 bg-white/95 pt-[max(0px,env(safe-area-inset-top,0px))] backdrop-blur-sm transition-colors duration-200 ease-out sm:gap-2',
        'dark:border-zinc-800 dark:bg-zinc-950/95',
      )}
    >
      <div className="flex w-full items-center gap-1 px-2 py-2 sm:gap-2 sm:px-3 md:px-4">
        <button
          type="button"
          className={cn(navBtnBase, 'lg:hidden')}
          aria-expanded={mobileOpen}
          aria-controls="app-sidebar"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={toggleMobile}
        >
          <span className="sr-only">Menu</span>
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            aria-hidden
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            )}
          </svg>
        </button>

        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="truncate text-base font-semibold tracking-tight text-zinc-900 sm:text-lg dark:text-zinc-50">
            Task Studio
          </span>
        </div>

        {user ? (
          <div
            className={cn(
              'hidden min-w-0 max-w-[10rem] items-center gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-2 py-1 sm:flex md:max-w-[14rem] dark:border-zinc-700 dark:bg-zinc-800/60',
            )}
            title={user.email}
          >
            <span className="truncate text-xs font-medium text-zinc-700 dark:text-zinc-200">
              {user.email}
            </span>
          </div>
        ) : null}

        <button
          type="button"
          className={cn(navBtnBase, user ? '' : 'hidden')}
          aria-label="Sign out"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5 md:h-6 md:w-6" aria-hidden />
        </button>

        <button
          type="button"
          className={navBtnBase}
          aria-pressed={isDark}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={toggleTheme}
        >
          <span className="sr-only">
            {isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          </span>
          {isDark ? (
            <svg
              className="h-5 w-5 transition-transform duration-200 ease-out md:h-6 md:w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
              />
            </svg>
          ) : (
            <svg
              className="h-5 w-5 transition-transform duration-200 ease-out md:h-6 md:w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
              />
            </svg>
          )}
        </button>

        <button
          type="button"
          className={cn(
            'hidden min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-medium text-zinc-700 transition-colors duration-200 ease-out md:px-4',
            'hover:bg-zinc-100 active:bg-zinc-200/80',
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500',
            'lg:inline-flex dark:text-zinc-200 dark:hover:bg-zinc-800 dark:active:bg-zinc-700',
          )}
          aria-pressed={collapsed}
          aria-label="Toggle sidebar width"
          onClick={toggleCollapsed}
        >
          <svg
            className="h-5 w-5 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5"
            />
          </svg>
          <span className="hidden xl:inline">Collapse</span>
        </button>
      </div>
    </header>
  )
}
