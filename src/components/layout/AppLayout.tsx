import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { MobileSidebar } from './MobileSidebar'
import { Sidebar } from './Sidebar'
import { SidebarProvider } from './SidebarContext'

function LayoutContent() {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-bg-page">
      <div className="fixed inset-y-0 left-0 z-40 hidden min-[1200px]:block">
        <Sidebar />
      </div>

      <MobileSidebar />

      <div className="flex min-h-dvh min-w-0 flex-col min-[1200px]:ml-[var(--sidebar-width)]">
        <Header />
        <main className="min-w-0 flex-1 px-4 pb-6 pt-4 sm:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export function AppLayout() {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  )
}
