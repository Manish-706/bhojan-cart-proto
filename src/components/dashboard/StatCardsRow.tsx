import { IndianRupee, RefreshCw, ShoppingBag, Users } from 'lucide-react'
import { statCards } from '@/constants/dashboard'
import { StatCard } from '@/components/ui/StatCard'

const icons = [ShoppingBag, Users, RefreshCw, IndianRupee]

/**
 * Keep four cards visible on desktop after the fixed sidebar takes space.
 */
export function StatCardsRow() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {statCards.map((card, index) => (
        <StatCard key={card.id} {...card} icon={icons[index]} />
      ))}
    </div>
  )
}
