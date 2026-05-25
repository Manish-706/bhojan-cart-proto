import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { SectionCard } from '@/components/ui/SectionCard'
import { orderChartData } from '@/constants/dashboard'

export function OrderChart() {
  return (
    <SectionCard title="Order Chart" className="h-full min-h-[250px]">
      <div className="h-[150px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={orderChartData}
            barGap={-8}
            barCategoryGap="36%"
            margin={{ top: 4, right: 4, bottom: 0, left: 4 }}
          >
            <CartesianGrid stroke="#F3F3F7" vertical={false} />
            <XAxis
              dataKey="day"
              tick={{ fill: '#9A9AA0', fontSize: 10, fontFamily: 'Poppins' }}
              axisLine={false}
              tickLine={false}
              interval={0}
            />
            <YAxis hide />
            <Tooltip cursor={false} />
            <Legend content={() => null} />
            <Bar dataKey="pizza" fill="#ECECF2" radius={[8, 8, 8, 8]} maxBarSize={9} />
            <Bar dataKey="burger" fill="#0C5814" radius={[8, 8, 8, 8]} maxBarSize={9} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-5">
        <div className="flex items-center gap-2 text-[12px] text-text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Burger
        </div>
        <div className="flex items-center gap-2 text-[12px] text-text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-chart-gray" />
          Pizza
        </div>
      </div>
    </SectionCard>
  )
}
