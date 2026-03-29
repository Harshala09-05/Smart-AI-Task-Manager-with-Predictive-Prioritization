import { Navbar } from './Navbar.jsx'
import { Sidebar } from './Sidebar.jsx'
import { cn } from '../utils/cn.js'

export function AppLayout({ children }) {
  return (
    <div
      className={cn(
        'min-h-dvh bg-zinc-100 text-zinc-900 transition-colors duration-200 ease-out',
        'dark:bg-zinc-950 dark:text-zinc-50',
      )}
    >
      <Navbar />
      <div className="flex pt-14 md:pt-14">
        <Sidebar />
        <div
          className={cn(
            'flex min-w-0 flex-1 flex-col',
            'pb-[max(1rem,env(safe-area-inset-bottom))]',
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
