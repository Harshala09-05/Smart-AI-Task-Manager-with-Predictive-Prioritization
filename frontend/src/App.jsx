import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout.jsx'
import { AuthProvider } from './context/AuthProvider.jsx'
import { SidebarProvider } from './context/SidebarProvider.jsx'
import { ThemeProvider } from './context/ThemeProvider.jsx'
import { ToastProvider } from './context/ToastProvider.jsx'
import { useAuth } from './hooks/useAuth.js'
import { Dashboard } from './pages/Dashboard.jsx'
import { Login } from './pages/Login.jsx'
import { Settings } from './pages/Settings.jsx'
import { Tasks } from './pages/Tasks.jsx'
import { cn } from './utils/cn.js'

function BootSplash() {
  return (
    <div
      className={cn(
        'flex min-h-dvh flex-col items-center justify-center gap-4 bg-zinc-100 dark:bg-zinc-950',
      )}
    >
      <span
        className="h-11 w-11 animate-spin rounded-full border-2 border-violet-600 border-t-transparent dark:border-violet-400"
        aria-hidden
      />
      <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Loading session…</p>
    </div>
  )
}

function AuthenticatedRoutes() {
  return (
    <SidebarProvider>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AppLayout>
    </SidebarProvider>
  )
}

function AppRoutes() {
  const { user, bootstrapping } = useAuth()
  if (bootstrapping) return <BootSplash />
  if (!user) return <Login />
  return <AuthenticatedRoutes />
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <HashRouter>
            <AppRoutes />
          </HashRouter>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
