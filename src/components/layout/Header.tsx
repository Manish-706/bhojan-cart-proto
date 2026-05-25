import { Bell, Menu, Search, Settings } from 'lucide-react'
import { useSidebar } from '@/components/layout/SidebarContext'

export function Header() {
  const { openMobile } = useSidebar()

  return (
    <header className="sticky top-0 z-30 h-[var(--header-height)] shrink-0 bg-bg-page shadow-[var(--shadow-header)]">
      <div className="flex h-full items-center justify-between gap-3 px-4 sm:px-5">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            type="button"
            onClick={openMobile}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg-card text-text-muted min-[1200px]:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <h1 className="truncate text-[20px] font-medium leading-7 text-text-primary">
            Welcome, Nihit !
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-2.5 min-[1200px]:gap-3">
          <div className="relative hidden lg:block">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="search"
              placeholder="Search"
              className="h-10 w-[220px] rounded-[22px] border border-search-border bg-bg-card pl-10 pr-4 text-[13px] outline-none placeholder:text-text-muted min-[1400px]:w-[320px]"
            />
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-bg-card text-text-muted"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-bg-card text-text-muted"
            aria-label="Settings"
          >
            <Settings className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <img
            src="/images/avatar.png"
            alt="User avatar"
            className="h-10 w-10 rounded-full border border-avatar-ring object-cover"
          />
        </div>
      </div>
    </header>
  )
}
