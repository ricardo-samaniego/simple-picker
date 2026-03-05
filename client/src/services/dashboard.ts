import api from './api'

export interface DashboardStats {
  ordersPending: number
  ordersCompletedToday: number
  ordersCancelledToday: number
  ordersReceivedToday: number
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const res = await api.get<{ success: boolean; data: DashboardStats }>(
    '/dashboard/stats'
  )
  if (!res.data.success) throw new Error('Failed to fetch dashboard stats')
  return res.data.data
}
