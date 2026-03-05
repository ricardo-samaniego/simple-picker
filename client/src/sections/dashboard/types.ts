/**
 * Dashboard section types
 */

export interface DashboardStats {
  ordersPending: number
  ordersCompletedToday: number
  ordersCancelledToday: number
  ordersReceivedToday: number
}

export interface NavCard {
  title: string
  description: string
  href: string
}

export interface DashboardProps {
  /** Warehouse order stats (pending, completed today, cancelled today, received today) */
  stats: DashboardStats
  /** Navigation cards (Order List, Order Import) */
  navigationCards: NavCard[]

  /** Called when user taps a navigation card */
  onNavigate?: (href: string) => void
}
