import { ChevronDown } from 'lucide-react'

interface DropdownProps {
  label: string
  className?: string
}

export function Dropdown({ label, className = '' }: DropdownProps) {
  return (
    <button
      type="button"
      className={`inline-flex h-7 max-w-full items-center gap-1 overflow-hidden rounded-2xl border border-border bg-bg-muted px-2 text-[12px] leading-5 text-text-secondary ${className}`}
    >
      <span className="truncate">{label}</span>
      <ChevronDown className="h-2 w-2 shrink-0 text-text-muted" strokeWidth={2} />
    </button>
  )
}
