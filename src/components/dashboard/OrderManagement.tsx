import { SectionCard } from '@/components/ui/SectionCard'
import { orderManagementRows } from '@/constants/dashboard'

const columns = [
  'Order Name',
  'Total Queries',
  'Pending',
  'Cancelled',
  'Delivered',
  'Order Received',
]

export function OrderManagement() {
  return (
    <SectionCard title="Order Management" dropdownLabel="Last 24 hr" className="min-h-[270px]">
      <div className="-mx-4 overflow-x-auto px-4">
        <table className="w-full min-w-[560px] border-separate border-spacing-0 text-left">
          <thead>
            <tr className="bg-bg-muted">
              {columns.map((col) => (
                <th
                  key={col}
                  className="border-b border-border px-2 py-2 text-[13px] font-normal leading-5 text-text-muted first:pl-0"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orderManagementRows.map((row) => (
              <tr key={row.id} className="border-b border-border last:border-0">
                <td className="py-2 pr-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary p-1">
                      <img
                        src={row.image}
                        alt={row.name}
                        className="h-full w-full rounded-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] leading-5 text-text-primary">
                        {row.name}
                      </p>
                      <p className="text-[12px] font-medium leading-4 text-accent">{row.price}</p>
                    </div>
                  </div>
                </td>
                <td className="px-2 py-2 text-[13px] text-text-primary">{row.queries}</td>
                <td className="px-2 py-2 text-[13px] text-text-primary">{row.pending}</td>
                <td className="px-2 py-2 text-[13px] text-text-primary">{row.cancelled}</td>
                <td className="px-2 py-2 text-[13px] text-text-primary">{row.delivered}</td>
                <td className="px-2 py-2 text-[13px] font-medium text-accent">{row.received}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  )
}
