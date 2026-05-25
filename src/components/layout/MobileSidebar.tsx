import { X } from 'lucide-react'
import { useEffect } from 'react'
import { Sidebar } from './Sidebar'
import { useSidebar } from './SidebarContext'

export function MobileSidebar() {
  const { mobileOpen, closeMobile } = useSidebar()

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  if (!mobileOpen) return null

  return (
    <div className="fixed inset-0 z-50 min-[1200px]:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        onClick={closeMobile}
        aria-label="Close menu overlay"
      />
      <div className="relative h-svh w-[var(--sidebar-width)] max-w-[85vw] bg-bg-card shadow-xl">
        <button
          type="button"
          onClick={closeMobile}
          className="absolute right-3 top-3 z-10 text-text-muted"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
        <Sidebar className="w-full" />
      </div>
    </div>
  )
}
