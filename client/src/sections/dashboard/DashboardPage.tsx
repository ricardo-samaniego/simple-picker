import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { getDashboardStats } from '../../services/dashboard'
import { Dashboard } from './components/Dashboard'
import type { DashboardStats, NavCard } from './types'

export function DashboardPage() {
  const { t } = useTranslation()
  const navigationCards: NavCard[] = [
    { title: t('dashboard.orderList'), description: t('dashboard.orderListDesc'), href: '/order-list' },
    { title: t('dashboard.orderImport'), description: t('dashboard.orderImportDesc'), href: '/order-import' },
  ]
  const navigate = useNavigate()
  const [stats, setStats] = useState<DashboardStats | null>(null)

  const refreshStats = useCallback(async () => {
    try {
      const data = await getDashboardStats()
      setStats(data)
    } catch {
      setStats({
        ordersPending: 0,
        ordersCompletedToday: 0,
        ordersCancelledToday: 0,
        ordersReceivedToday: 0,
      })
    }
  }, [])

  useEffect(() => {
    refreshStats()
  }, [refreshStats])

  return (
    <Dashboard
      stats={stats ?? { ordersPending: 0, ordersCompletedToday: 0, ordersCancelledToday: 0, ordersReceivedToday: 0 }}
      navigationCards={navigationCards}
      onNavigate={(href) => navigate(href)}
    />
  )
}
