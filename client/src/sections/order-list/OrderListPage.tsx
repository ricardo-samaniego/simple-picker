import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import type { OrderState } from './types'
import { OrderList } from './components'
import {
  listOrders,
  takeOrder,
  releaseOrder,
  cancelOrder,
  resendToPending,
} from '../../services/orders'
import type { OrderListRow } from './types'

const PAGE_SIZE = 20

export function OrderListPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState<OrderState>('Pending')
  const [page, setPage] = useState(0)
  const [orders, setOrders] = useState<OrderListRow[]>([])
  const [hasMore, setHasMore] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [mutating, setMutating] = useState(false)

  const fetchOrders = useCallback(async () => {
    setIsLoading(true)
    try {
      const { orders: data, hasMore: more } = await listOrders({
        state: activeTab,
        page,
        pageSize: PAGE_SIZE,
      })
      setOrders(data)
      setHasMore(more)
    } catch {
      setOrders([])
      setHasMore(false)
    } finally {
      setIsLoading(false)
    }
  }, [activeTab, page])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  const handleTabChange = useCallback((state: OrderState) => {
    setActiveTab(state)
    setPage(0)
  }, [])

  const handleLoadMore = useCallback(() => {
    if (isLoading || !hasMore) return
    setPage((p) => p + 1)
  }, [isLoading, hasMore])

  const handleTakeOrder = useCallback(
    async (orderId: string) => {
      if (!user) return
      setMutating(true)
      try {
        await takeOrder(orderId, user.id)
        navigate(`/picking/${orderId}`)
      } catch {
        setMutating(false)
      }
    },
    [navigate, user]
  )

  const handleContinuePicking = useCallback(
    (orderId: string) => {
      navigate(`/picking/${orderId}`)
    },
    [navigate]
  )

  const refetch = useCallback(async () => {
    setPage(0)
    setIsLoading(true)
    try {
      const { orders: data, hasMore: more } = await listOrders({
        state: activeTab,
        page: 0,
        pageSize: PAGE_SIZE,
      })
      setOrders(data)
      setHasMore(more)
    } catch {
      setOrders([])
      setHasMore(false)
    } finally {
      setIsLoading(false)
    }
  }, [activeTab])

  const handleReleaseOrder = useCallback(async (orderId: string) => {
    setMutating(true)
    try {
      await releaseOrder(orderId)
      await refetch()
    } finally {
      setMutating(false)
    }
  }, [refetch])

  const handleCancelOrder = useCallback(async (orderId: string) => {
    setMutating(true)
    try {
      await cancelOrder(orderId)
      await refetch()
    } finally {
      setMutating(false)
    }
  }, [refetch])

  const handleResendToPending = useCallback(async (orderId: string) => {
    setMutating(true)
    try {
      await resendToPending(orderId)
      await refetch()
    } finally {
      setMutating(false)
    }
  }, [refetch])

  const handleViewOrder = useCallback(
    (orderId: string) => {
      navigate(`/picking/${orderId}`)
    },
    [navigate]
  )

  return (
    <OrderList
      orders={orders}
      activeTab={activeTab}
      currentOperatorId={user?.id ?? ''}
      hasMore={hasMore}
      isLoading={isLoading || mutating}
      onTabChange={handleTabChange}
      onLoadMore={handleLoadMore}
      onTakeOrder={handleTakeOrder}
      onContinuePicking={handleContinuePicking}
      onReleaseOrder={handleReleaseOrder}
      onCancelOrder={handleCancelOrder}
      onResendToPending={handleResendToPending}
      onViewOrder={handleViewOrder}
    />
  )
}
