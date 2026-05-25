import { MapPin } from 'lucide-react'
import { SectionCard } from '@/components/ui/SectionCard'

export function CustomerMap() {
  return (
    <SectionCard title="Customer Map" className="min-h-[270px]">
      <div className="relative h-[178px] min-w-0 overflow-hidden rounded-2xl">
        <img
          src="/images/map-6f59a1.png"
          alt="Customer locations map"
          className="h-full w-full border border-border object-cover"
        />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ filter: 'drop-shadow(var(--shadow-pin))' }}
        >
          <MapPin className="h-8 w-8 fill-primary text-primary" strokeWidth={1} />
        </div>
      </div>
    </SectionCard>
  )
}
