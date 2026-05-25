import { SectionCard } from '@/components/ui/SectionCard'
import { popularItems } from '@/constants/dashboard'

const radialPills = [
  { x: 53, y: 6, width: 24, height: 8, fill: '#0C5814' },
  { x: 54, y: 18, width: 22, height: 8, fill: '#1D942A' },
  { x: 56, y: 30, width: 18, height: 8, fill: '#4BF343' },
  { x: 53, y: 90, width: 24, height: 8, fill: '#4BF343' },
  { x: 54, y: 102, width: 22, height: 8, fill: '#1D942A' },
  { x: 53, y: 114, width: 24, height: 8, fill: '#0C5814' },
  { x: 6, y: 55, width: 8, height: 24, fill: '#0C5814' },
  { x: 18, y: 56, width: 8, height: 22, fill: '#1D942A' },
  { x: 30, y: 58, width: 8, height: 18, fill: '#4BF343' },
  { x: 90, y: 58, width: 8, height: 18, fill: '#4BF343' },
  { x: 102, y: 56, width: 8, height: 22, fill: '#1D942A' },
  { x: 114, y: 55, width: 8, height: 24, fill: '#0C5814' },
]

function PopularItemsRadial() {
  return (
    <div className="relative h-[128px] w-[128px] shrink-0">
      <svg className="h-full w-full" viewBox="0 0 128 128" role="img" aria-label="Popular item distribution">
        <circle cx="64" cy="64" r="56" fill="none" stroke="#E8E8EE" strokeWidth="4" />
        <circle cx="64" cy="64" r="43" fill="none" stroke="#E8E8EE" strokeWidth="4" />
        <circle cx="64" cy="64" r="30" fill="none" stroke="#E8E8EE" strokeWidth="4" />
        <circle cx="64" cy="64" r="17" fill="none" stroke="#F0F0F4" strokeWidth="4" />
        {radialPills.map((pill) => (
          <rect key={`${pill.x}-${pill.y}`} rx="4" {...pill} />
        ))}
        <circle cx="64" cy="64" r="10" fill="#4BF343" opacity="0.85" />
      </svg>
      <div className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-[22px] font-medium leading-none text-white shadow-[0_4px_12px_rgba(0,0,0,0.35)] ring-4 ring-[#263126]">
        A
      </div>
    </div>
  )
}

export function PopularItems() {
  return (
    <SectionCard title="Popular Items" className="h-full min-h-[250px]">
      <div className="flex min-w-0 flex-col items-center gap-4 sm:flex-row sm:items-center">
        <PopularItemsRadial />

        <ul className="grid w-full min-w-0 flex-1 grid-cols-1 gap-x-5 gap-y-3 min-[520px]:grid-cols-2">
          {popularItems.map((item) => (
            <li key={item.name} className="min-w-0">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate text-[12px] leading-4 text-text-secondary">{item.name}</span>
              </div>
              <p className="mt-1 pl-3.5 text-[15px] font-medium leading-5 text-text-primary">
                {item.count}{' '}
                <span className="text-[12px] font-normal text-text-muted">({item.percent})</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </SectionCard>
  )
}
