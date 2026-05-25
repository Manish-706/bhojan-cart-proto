import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  ChefHat,
  UtensilsCrossed,
  Users,
  MessageSquare,
  CreditCard,
  Tag,
  HelpCircle,
  LogOut,
} from 'lucide-react'

export interface NavItem {
  id: string
  label: string
  path: string
  icon: LucideIcon
}

export const mainNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { id: 'kitchen', label: 'Kitchen Operations', path: '/kitchen', icon: ChefHat },
  { id: 'menus', label: 'Menus', path: '/menus', icon: UtensilsCrossed },
  { id: 'customers', label: 'Customers', path: '/customers', icon: Users },
  { id: 'messages', label: 'Messages', path: '/messages', icon: MessageSquare },
  { id: 'payments', label: 'Payments', path: '/payments', icon: CreditCard },
]

export const sidebarActions = [
  { id: 'labels', label: 'Generate Lables', path: '/labels', icon: Tag, variant: 'primary' as const },
  { id: 'help', label: 'Get Help', path: '/help', icon: HelpCircle, variant: 'muted' as const },
  { id: 'logout', label: 'Logout', path: '/logout', icon: LogOut, variant: 'logout' as const },
]
