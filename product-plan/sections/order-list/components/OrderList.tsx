import { useCallback, useEffect, useRef, useState } from 'react'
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

const TAB_LABELS: Record<OrderState, string> = {
  Pending: 'Pending',
  InProgress: 'In Progress',
  Served: 'Served',
  Cancelled: 'Cancelled',
}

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
}: OrderListProps) {
  const [cancelConfirmOrderId, setCancelConfirmOrderId] = useState<
    string | null
  >(null)
  const loadMoreRef = useRef<HTMLDivElement>(null)

  const handleCancelClick = useCallback(
    (orderId: string) => {
      const order = orders.find((o) => o.id === orderId)
      if (!order) return
      if (order.state === 'InProgress') {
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
          Order List
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          Browse and manage orders by status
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
                {TAB_LABELS[tab]}
              </TabsTrigger>
            )
          )}
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="space-y-3">
            {orders.length === 0 ? (
              <div className="rounded-lg border border-dashed border-stone-300 py-12 text-center text-sm text-stone-500 dark:border-stone-600 dark:text-stone-400">
                No orders in this tab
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
                    Loading…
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
            <DialogTitle>Cancel order in progress</DialogTitle>
            <DialogDescription>
              Before cancelling, return any picked goods to their original
              locations. The order progress will be reset and the order will move
              to Cancelled.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={handleCancelDismiss}>
              Keep order
            </Button>
            <Button variant="destructive" onClick={handleCancelConfirm}>
              Cancel order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
