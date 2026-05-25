import { Dropdown } from '@/components/ui/Dropdown'
import { orderSummaryStats } from '@/constants/dashboard'

export function OrderSummary() {
  return (
    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] border border-border bg-bg-card p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="min-w-0 flex-1 truncate text-[14px] font-medium leading-6 text-text-primary">
          Order Summary
        </h2>
        <Dropdown label="Monthly" className="shrink-0" />
      </div>

      <div className="min-w-0 flex-1 overflow-hidden rounded-[20px] border border-border bg-bg-muted">
        <div className="grid grid-cols-2">
          {orderSummaryStats.map((stat, index) => (
            <div
              key={stat.label}
              className={`min-w-0 px-4 py-3.5 ${
                index % 2 === 0 ? 'border-r border-border' : ''
              } ${index < 2 ? 'border-b border-border' : ''}`}
            >
              <p className="text-[11px] leading-4 text-text-muted">{stat.label}</p>
              <p className="mt-1 text-[14px] font-semibold leading-5 text-text-primary">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2.5 flex items-center gap-2">
        <p className="min-w-0 flex-1 truncate text-[12px] leading-4 text-text-secondary">New Order</p>
        <span className="inline-flex h-5 min-w-10 items-center justify-center rounded-full bg-primary px-2 text-[12px] font-semibold leading-none text-white">
          732
        </span>
        <button type="button" className="shrink-0 text-[12px] leading-4 text-accent underline underline-offset-2">
          View All
        </button>
      </div>
    </div>
  )
}
