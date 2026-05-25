import { MoreHorizontal, TrendingDown, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  compare: string
  change: number
  trend: 'up' | 'down'
  icon: LucideIcon
}

export function StatCard({ title, value, compare, change, trend, icon: Icon }: StatCardProps) {
  const isDown = trend === 'down'

  return (
    <article className="flex min-h-[146px] min-w-0 flex-col overflow-hidden rounded-[22px] border border-border bg-bg-card p-4">
      {/* Row 1: icon + title + menu */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary">
            <Icon className="h-5 w-5 text-white" strokeWidth={1.75} />
          </div>
          <p className="min-w-0 text-[14px] font-medium leading-5 text-text-primary">{title}</p>
        </div>
        <button type="button" className="shrink-0 pt-1 text-text-muted" aria-label="More options">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      {/* Row 2: value + badge */}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="shrink-0 text-[20px] font-medium leading-7 text-text-primary">{value}</span>
        <span
          className={`inline-flex shrink-0 items-center gap-1 rounded-xl px-2 py-0.5 text-[12px] font-medium leading-[18px] ${
            isDown ? 'bg-danger/10 text-danger' : 'bg-primary/10 text-primary'
          }`}
        >
          {isDown ? <TrendingDown className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
          {change}%
        </span>
      </div>

      {/* Row 3: compare — wrap inside card */}
      <p className="mt-auto pt-2 text-[12px] leading-4 break-words text-text-muted">{compare}</p>
    </article>
  )
}
