import { CustomerGrowthChart } from '@/components/dashboard/CustomerGrowthChart'
import { CustomerMap } from '@/components/dashboard/CustomerMap'
import { OrderChart } from '@/components/dashboard/OrderChart'
import { OrderManagement } from '@/components/dashboard/OrderManagement'
import { OrderSummary } from '@/components/dashboard/OrderSummary'
import { PopularItems } from '@/components/dashboard/PopularItems'
import { PurchasesSection } from '@/components/dashboard/PurchasesSection'
import { StatCardsRow } from '@/components/dashboard/StatCardsRow'

/**
 * 12-column grid (Figma content ~1552px):
 * Row 2: Growth 6 | Purchases 3 | Summary 3
 * Row 3: Order Chart 6 | Popular Items 6
 * Row 4: Order Mgmt 9 | Customer Map 3
 */
export function DashboardPage() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-[1600px] space-y-3">
      <StatCardsRow />

      {/* Row 2 — Customer Growth + Purchases + Order Summary */}
      <div className="grid grid-cols-1 items-stretch gap-3 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-6">
          <CustomerGrowthChart />
        </div>
        <div className="h-full min-w-0 xl:col-span-3">
          <PurchasesSection />
        </div>
        <div className="h-full min-w-0 xl:col-span-3">
          <OrderSummary />
        </div>
      </div>

      {/* Row 3 — Order Chart + Popular Items (equal width) */}
      <div className="grid grid-cols-1 items-start gap-3 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-6">
          <OrderChart />
        </div>
        <div className="min-w-0 xl:col-span-6">
          <PopularItems />
        </div>
      </div>

      {/* Row 4 — Order Management + Customer Map */}
      <div className="grid grid-cols-1 items-start gap-3 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-9">
          <OrderManagement />
        </div>
        <div className="min-w-0 xl:col-span-3">
          <CustomerMap />
        </div>
      </div>
    </div>
  )
}
