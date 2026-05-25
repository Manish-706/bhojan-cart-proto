import { Package, UserPlus } from 'lucide-react'
import { SectionCard } from '@/components/ui/SectionCard'
import { purchaseCards } from '@/constants/dashboard'

const icons = [Package, UserPlus]

export function PurchasesSection() {
  return (
    <SectionCard title="Purchases" className="h-full">
      <div className="flex flex-col gap-3">
        {purchaseCards.map((card, i) => {
          const Icon = icons[i]
          return (
            <div
              key={card.title}
              className="min-w-0 rounded-[20px] border border-border bg-bg-muted px-3 py-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-4 w-4 text-primary" strokeWidth={1.75} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium leading-5 text-text-primary">
                    {card.title}
                  </p>
                  <p className="truncate text-[11px] leading-4 text-text-secondary">
                    {card.change}
                  </p>
                </div>

                <p className="shrink-0 text-right text-[11px] font-medium leading-4 text-text-primary">
                  {card.value}
                </p>
              </div>

              <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${card.progress}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </SectionCard>
  )
}
