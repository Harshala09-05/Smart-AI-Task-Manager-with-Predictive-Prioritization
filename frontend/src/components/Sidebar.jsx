import { NavLink } from 'react-router-dom'
import { useSidebar } from '../hooks/useSidebar.js'
import { cn } from '../utils/cn.js'

const navItems = [
  {
    label: 'Dashboard',
    to: '/dashboard',
    paths: [
      'M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6Z',
      'M13.5 15.75A2.25 2.25 0 0 1 15.75 13.5H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z',
      'M13.5 6A2.25 2.25 0 0 1 15.75 3.75H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25A2.25 2.25 0 0 1 13.5 8.25V6Z',
      'M3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25Z',
    ],
  },
  {
    label: 'Tasks',
    to: '/tasks',
    paths: [
      'M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664v.75h-4.5M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z',
    ],
  },
  {
    label: 'Settings',
    to: '/settings',
    paths: [
      'M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.431.992a6.932 6.932 0 0 1 0 .255c-.007.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.02-.397-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 0 1 0-.255c.007-.378-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281Z',
      'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    ],
  },
]

function NavIcon({ paths, className }) {
  return (
    <svg
      className={cn(
        'h-5 w-5 shrink-0 text-zinc-500 md:h-6 md:w-6 dark:text-zinc-400',
        className,
      )}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden
    >
      {paths.map((d) => (
        <path key={d.slice(0, 24)} strokeLinecap="round" strokeLinejoin="round" d={d} />
      ))}
    </svg>
  )
}

const linkClass = ({ isActive }) =>
  cn(
    'flex min-h-11 items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors sm:min-h-12 sm:py-2.5 md:text-base lg:text-sm',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500',
    isActive
      ? 'bg-violet-600 text-white shadow-md dark:bg-violet-600 dark:text-white'
      : cn(
          'text-zinc-700 active:bg-zinc-200/80 hover:bg-white hover:text-zinc-900',
          'dark:text-zinc-300 dark:active:bg-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-white',
        ),
  )

export function Sidebar() {
  const { mobileOpen, closeMobile, collapsed } = useSidebar()

  return (
    <>
      <button
        type="button"
        className={cn(
          'fixed inset-x-0 bottom-0 top-14 z-30 bg-zinc-950/50 transition-opacity lg:hidden dark:bg-black/60',
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        aria-hidden={!mobileOpen}
        tabIndex={-1}
        aria-label="Close menu"
        onClick={closeMobile}
      />

      <aside
        id="app-sidebar"
        className={cn(
          'fixed left-0 z-40 flex flex-col border-r border-zinc-200 bg-zinc-50 transition-[transform,width,background-color,border-color] duration-200 ease-out',
          'overscroll-contain dark:border-zinc-800 dark:bg-zinc-900',
          'top-14 max-lg:shadow-xl',
          'h-[calc(100dvh-3.5rem)] w-[min(20rem,92vw)] max-lg:-translate-x-full',
          mobileOpen && 'max-lg:translate-x-0',
          'lg:relative lg:top-0 lg:z-0 lg:h-auto lg:min-h-[calc(100dvh-3.5rem)] lg:max-w-none lg:translate-x-0 lg:shadow-none',
          collapsed ? 'lg:w-16' : 'lg:w-64',
        )}
      >
        <nav
          className="flex flex-1 flex-col gap-1 overflow-y-auto p-2 sm:p-3"
          aria-label="Main"
        >
          {navItems.map(({ label, to, paths }) => (
            <NavLink
              key={label}
              to={to}
              className={({ isActive }) =>
                cn(linkClass({ isActive }), collapsed && 'lg:justify-center lg:px-2')
              }
              onClick={() => closeMobile()}
            >
              {({ isActive }) => (
                <>
                  <NavIcon
                    paths={paths}
                    className={isActive ? 'text-white' : undefined}
                  />
                  <span className={cn('truncate', collapsed && 'lg:sr-only')}>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}
