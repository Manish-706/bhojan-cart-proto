import { NavLink } from 'react-router-dom'
import { mainNavItems, sidebarActions } from '@/constants/navigation'
import { useSidebar } from '@/components/layout/SidebarContext'
import { cn } from '@/lib/utils'

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const { closeMobile } = useSidebar()

  return (
    <aside
      className={cn(
        'grid h-svh w-[var(--sidebar-width)] grid-rows-[auto_1fr_auto] bg-bg-card',
        className
      )}
    >
      {/* Logo — Figma y:29, h:48 */}
      <div className="px-4 pt-5">
        <img
          src="/images/logo.png"
          alt="Bhojan Kart"
          className="h-8 w-[126px] max-w-full object-contain object-left"
        />
      </div>

      {/* Nav at top of middle row — 1fr creates space above bottom actions */}
      <div className="flex flex-col justify-start px-4 pt-4">
        <ul className="flex flex-col gap-2.5">
          {mainNavItems.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                onClick={closeMobile}
                className={({ isActive }) =>
                  cn(
                    'flex h-10 min-w-0 items-center rounded-[var(--radius-nav)]',
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-text-muted hover:bg-bg-muted'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                      <item.icon
                        className={cn('h-4 w-4', isActive ? 'text-white' : 'text-text-muted')}
                        strokeWidth={1.75}
                      />
                    </span>
                    <span className="min-w-0 truncate pr-2 text-[13px] font-medium leading-5">
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom actions — pinned to viewport bottom */}
      <div className="flex flex-col gap-2.5 px-4 pb-4">
        {sidebarActions.map((action) => {
          const isPrimary = action.variant === 'primary'
          const isLogout = action.variant === 'logout'

          return (
            <NavLink
              key={action.id}
              to={action.path}
              onClick={closeMobile}
              className={cn(
                'flex h-10 min-w-0 items-center gap-2.5 rounded-[var(--radius-nav)] px-3.5 text-[13px] font-medium leading-5',
                isPrimary && 'bg-primary text-white',
                action.variant === 'muted' && 'bg-bg-muted text-text-secondary',
                isLogout && 'bg-bg-muted text-accent'
              )}
            >
              <action.icon
                className={cn('h-4 w-4 shrink-0', isLogout && 'text-accent')}
                strokeWidth={1.75}
              />
              <span className="truncate">{action.label}</span>
            </NavLink>
          )
        })}
      </div>
    </aside>
  )
}
