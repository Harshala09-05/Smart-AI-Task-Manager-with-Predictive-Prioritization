import { useCallback, useEffect, useMemo, useState } from 'react'
import { SidebarContext } from './sidebar-context.js'

export function SidebarProvider({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const closeMobile = useCallback(() => setMobileOpen(false), [])
  const openMobile = useCallback(() => setMobileOpen(true), [])
  const toggleMobile = useCallback(() => setMobileOpen((v) => !v), [])
  const toggleCollapsed = useCallback(() => setCollapsed((v) => !v), [])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (mq.matches) setMobileOpen(false)
    }
    mq.addEventListener('change', onChange)
    onChange()
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const value = useMemo(
    () => ({
      mobileOpen,
      collapsed,
      openMobile,
      closeMobile,
      toggleMobile,
      toggleCollapsed,
    }),
    [
      mobileOpen,
      collapsed,
      openMobile,
      closeMobile,
      toggleMobile,
      toggleCollapsed,
    ],
  )

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  )
}
