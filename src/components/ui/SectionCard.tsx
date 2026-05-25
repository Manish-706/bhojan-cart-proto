import type { ReactNode } from 'react'
import { Dropdown } from './Dropdown'

interface SectionCardProps {
  title: string
  dropdownLabel?: string
  children: ReactNode
  className?: string
}

export function SectionCard({
  title,
  dropdownLabel = 'Monthly',
  children,
  className = '',
}: SectionCardProps) {
  return (
    <section
      className={`min-w-0 overflow-hidden rounded-[22px] border border-border bg-bg-card p-4 ${className}`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="min-w-0 flex-1 truncate text-[14px] font-medium leading-6 text-text-primary">
          {title}
        </h2>
        <Dropdown label={dropdownLabel} className="max-w-full shrink-0" />
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
