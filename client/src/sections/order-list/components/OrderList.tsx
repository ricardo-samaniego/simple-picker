import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { OrderListProps, OrderState } from '../types'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../../../components/ui/dialog'
import { Button } from '../../../components/ui/button'
import { OrderListRow } from './OrderListRow'

export function OrderList({
  orders,
  activeTab,
  currentOperatorId,
  hasMore,
  isLoading,
  onTabChange,
  onLoadMore,
  onTakeOrder,
  onContinuePicking,
  onReleaseOrder,
  onCancelOrder,
  onResendToPending,
  onViewOrder,
}: OrderListProps) {
  const { t } = useTranslation()
  const tabLabels: Record<OrderState, string> = {
    Pending: t('orderList.pending'),
    InProgress: t('orderList.inProgress'),
    Served: t('orderList.served'),
    Cancelled: t('orderList.cancelled'),
  }
  const [cancelConfirmOrderId, setCancelConfirmOrderId] = useState<
    string | null
  >(null)
  const loadMoreRef = useRef<HTMLDivElement>(null)

  const handleCancelClick = useCallback(
    (orderId: string) => {
      const order = orders.find((o) => o.id === orderId)
      if (!order) return
      if (order.state === 'Pending' || order.state === 'InProgress') {
        setCancelConfirmOrderId(orderId)
      } else {
        onCancelOrder?.(orderId)
      }
    },
    [orders, onCancelOrder]
  )

  const handleCancelConfirm = useCallback(() => {
    if (cancelConfirmOrderId) {
      onCancelOrder?.(cancelConfirmOrderId)
      setCancelConfirmOrderId(null)
    }
  }, [cancelConfirmOrderId, onCancelOrder])

  const handleCancelDismiss = useCallback(() => {
    setCancelConfirmOrderId(null)
  }, [])

  useEffect(() => {
    const el = loadMoreRef.current
    if (!el || !hasMore || isLoading) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) onLoadMore?.()
      },
      { threshold: 0.1, rootMargin: '100px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hasMore, isLoading, onLoadMore])

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-6">
      <div>
        <h1 className="text-xl font-semibold text-stone-900 dark:text-stone-100">
          {t('orderList.title')}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          {t('orderList.subtitle')}
        </p>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(v) => onTabChange?.(v as OrderState)}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-4 bg-stone-100 dark:bg-stone-800">
          {(['Pending', 'InProgress', 'Served', 'Cancelled'] as const).map(
            (tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-900 dark:data-[state=active]:bg-amber-900/40 dark:data-[state=active]:text-amber-100"
              >
                {tabLabels[tab]}
              </TabsTrigger>
            )
          )}
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="space-y-3">
            {orders.length === 0 ? (
              <div className="rounded-lg border border-dashed border-stone-300 py-12 text-center text-sm text-stone-500 dark:border-stone-600 dark:text-stone-400">
                {t('orderList.noOrders')}
              </div>
            ) : (
              orders.map((order) => (
                <OrderListRow
                  key={order.id}
                  order={order}
                  currentOperatorId={currentOperatorId}
                  onTakeOrder={onTakeOrder}
                  onContinuePicking={onContinuePicking}
                  onReleaseOrder={onReleaseOrder}
                  onCancelOrder={handleCancelClick}
                  onResendToPending={onResendToPending}
                  onViewOrder={onViewOrder}
                />
              ))
            )}

            {hasMore && (
              <div
                ref={loadMoreRef}
                className="flex justify-center py-4"
                aria-hidden
              >
                {isLoading ? (
                  <span className="text-sm text-stone-500 dark:text-stone-400">
                    {t('orderList.loading')}
                  </span>
                ) : null}
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={!!cancelConfirmOrderId} onOpenChange={(open) => !open && handleCancelDismiss()}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {cancelConfirmOrderId && orders.find((o) => o.id === cancelConfirmOrderId)?.state === 'InProgress'
                ? t('orderList.cancelOrderInProgress')
                : t('orderList.cancelOrder')}
            </DialogTitle>
            <DialogDescription>
              {cancelConfirmOrderId && orders.find((o) => o.id === cancelConfirmOrderId)?.state === 'InProgress' ? (
                t('orderList.cancelConfirmInProgress')
              ) : (
                t('orderList.cancelConfirm')
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={handleCancelDismiss}>
              {t('orderList.keepOrder')}
            </Button>
            <Button variant="destructive" onClick={handleCancelConfirm}>
              {t('orderList.cancelOrder')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
