import { useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { SectionCard } from '@/components/ui/SectionCard'
import { customerGrowthData, customerGrowthMonths } from '@/constants/dashboard'
import { cn } from '@/lib/utils'

export function CustomerGrowthChart() {
  const [activeMonth, setActiveMonth] = useState('Jun')
  const activeIndex = Math.max(
    customerGrowthData.findIndex((item) => item.month === activeMonth),
    0
  )
  const activePoint = customerGrowthData[activeIndex]
  const newCustomerValues = customerGrowthData.map((item) => item.new)
  const minCustomerValue = Math.min(...newCustomerValues)
  const maxCustomerValue = Math.max(...newCustomerValues)
  const activeX = (activeIndex / (customerGrowthData.length - 1)) * 100
  const activeY =
    18 +
    (1 - (activePoint.new - minCustomerValue) / (maxCustomerValue - minCustomerValue)) * 58

  return (
    <SectionCard title="Customer Growth" dropdownLabel="2026" className="min-h-[270px]">
      <div className="relative h-[148px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={customerGrowthData} margin={{ top: 18, right: 8, bottom: 8, left: 8 }}>
            <CartesianGrid stroke="#EFEFF4" vertical={false} />
            <XAxis dataKey="month" hide />
            <YAxis hide domain={['dataMin - 2000', 'dataMax + 2000']} />
            <Tooltip
              contentStyle={{
                background: '#0C5814',
                border: 'none',
                borderRadius: 8,
                color: '#fff',
                fontSize: 13,
                fontFamily: 'Poppins',
              }}
              formatter={(value) => [Number(value).toLocaleString(), '']}
            />
            <Line
              type="monotone"
              dataKey="new"
              stroke="#0C5814"
              strokeWidth={1.2}
              dot={false}
              activeDot={{ r: 4, fill: '#0C5814', stroke: '#ffffff', strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="regular"
              stroke="#C8C7CC"
              strokeWidth={1}
              dot={false}
              activeDot={false}
            />
          </LineChart>
        </ResponsiveContainer>
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${activeX}%`, top: `${activeY}%` }}
        >
          <div className="mb-1 rounded-[10px] bg-primary px-2 py-0.5 text-[11px] font-medium leading-4 text-white">
            {activePoint.new.toLocaleString()}
          </div>
          <div className="mx-auto h-2 w-2 rounded-full bg-primary" />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 text-[12px] text-text-secondary">
          <span className="h-2 w-2 rounded-full bg-primary" />
          New Customer
        </div>
        <div className="flex items-center gap-2 text-[12px] text-text-secondary">
          <span className="h-2 w-2 rounded-full bg-chart-gray" />
          Regular Customer
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {customerGrowthMonths.map((month) => (
          <button
            key={month}
            type="button"
            onClick={() => setActiveMonth(month)}
            className={cn(
              'shrink-0 rounded-[25px] border px-2.5 py-0.5 text-[11px] leading-4',
              activeMonth === month
                ? 'border-transparent bg-primary text-white'
                : 'border-[#dadada] bg-bg-card text-text-primary'
            )}
          >
            {month}
          </button>
        ))}
      </div>
    </SectionCard>
  )
}
