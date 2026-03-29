import { useCallback, useContext, useMemo, useState } from 'react'
import { cn } from '../utils/cn.js'
import { Sparkles, X, XCircle } from '../components/icons.jsx'
import { ToastContext } from './toast-context.js'

let idSeq = 0

function ToastItem({ toast, onDismiss }) {
  return (
    <div
      role="status"
      className={cn(
        'toast-enter pointer-events-auto flex min-w-0 items-start gap-3 rounded-2xl border px-4 py-3 shadow-xl backdrop-blur-md transition-all duration-300 ease-out',
        toast.variant === 'success' &&
          'border-emerald-200/80 bg-emerald-50/95 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/90 dark:text-emerald-50',
        toast.variant === 'error' &&
          'border-red-200/80 bg-red-50/95 text-red-950 dark:border-red-900/60 dark:bg-red-950/90 dark:text-red-50',
        toast.variant === 'info' &&
          'border-violet-200/80 bg-violet-50/95 text-violet-950 dark:border-violet-800 dark:bg-violet-950/90 dark:text-violet-50',
      )}
    >
      <span
        className={cn(
          'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl',
          toast.variant === 'success' && 'bg-emerald-200/80 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100',
          toast.variant === 'error' && 'bg-red-200/80 text-red-900 dark:bg-red-900 dark:text-red-100',
          toast.variant === 'info' && 'bg-violet-200/80 text-violet-900 dark:bg-violet-900 dark:text-violet-100',
        )}
      >
        {toast.variant === 'error' ? (
          <XCircle className="h-4 w-4" aria-hidden />
        ) : toast.variant === 'success' ? (
          <Sparkles className="h-4 w-4" aria-hidden />
        ) : (
          <Sparkles className="h-4 w-4" aria-hidden />
        )}
      </span>
      <p className="min-w-0 flex-1 text-sm font-medium leading-snug">{toast.message}</p>
      <button
        type="button"
        className={cn(
          '-m-1 flex min-h-8 min-w-8 shrink-0 items-center justify-center rounded-lg text-current opacity-70 transition-opacity hover:opacity-100',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500',
        )}
        aria-label="Dismiss notification"
        onClick={() => onDismiss(toast.id)}
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
    </div>
  )
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback((message, options = {}) => {
    const variant = options.variant ?? 'info'
    const id = ++idSeq
    const duration = options.duration ?? 4200
    setToasts((list) => [...list, { id, message, variant }])
    if (duration > 0) {
      window.setTimeout(() => {
        dismiss(id)
      }, duration)
    }
    return id
  }, [dismiss])

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className={cn(
          'pointer-events-none fixed bottom-0 right-0 z-[100] flex max-h-[50dvh] w-full max-w-md flex-col gap-2 overflow-y-auto p-3',
          'pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] sm:p-4',
        )}
        aria-live="polite"
      >
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return ctx
}
