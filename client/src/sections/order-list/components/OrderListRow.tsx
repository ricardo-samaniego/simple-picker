import { useTranslation } from 'react-i18next'
import type { OrderListRow as OrderListRowType } from '../types'
import { cn } from '../../../lib/utils'
import { Badge } from '../../../components/ui/badge'
import { Button } from '../../../components/ui/button'
import { Package, Play, RotateCcw, Trash2, Unlock } from 'lucide-react'

interface OrderListRowProps {
  order: OrderListRowType
  currentOperatorId: string
  onTakeOrder?: (orderId: string) => void
  onContinuePicking?: (orderId: string) => void
  onReleaseOrder?: (orderId: string) => void
  onCancelOrder?: (orderId: string) => void
  onResendToPending?: (orderId: string) => void
  onViewOrder?: (orderId: string) => void
}


export function OrderListRow({
  order,
  currentOperatorId,
  onTakeOrder,
  onContinuePicking,
  onReleaseOrder,
  onCancelOrder,
  onResendToPending,
  onViewOrder,
}: OrderListRowProps) {
  const { t, i18n } = useTranslation()
  const locale = i18n.language?.split('-')[0] ?? 'en'

  const formatDate = (iso: string) => {
    const d = new Date(iso)
    return d.toLocaleDateString(locale, {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const formatPriority = (priority: number) => {
    const labels: Record<number, string> = {
      1: t('orderList.high'),
      2: t('orderList.medium'),
      3: t('orderList.low'),
    }
    return labels[priority] ?? `P${priority}`
  }

  const formatPickingType = (pickingType: 'byReference' | 'byLocation') =>
    pickingType === 'byReference' ? t('orderList.scanProduct') : t('orderList.scanLocation')

  const isOwn = order.reservedByOperatorId === currentOperatorId
  const isBlocked =
    order.state === 'InProgress' &&
    order.reservedByOperatorId !== null &&
    !isOwn

  const canCancel =
    order.state !== 'Served' && order.state !== 'Cancelled'

  const handleRowClick = () => {
    if (order.state === 'Served' && onViewOrder) {
      onViewOrder(order.id)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (order.state === 'Served' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      handleRowClick()
    }
  }

  return (
    <div
      role={order.state === 'Served' ? 'button' : undefined}
      tabIndex={order.state === 'Served' ? 0 : undefined}
      onClick={handleRowClick}
      onKeyDown={handleKeyDown}
      className={cn(
        'flex flex-col gap-3 rounded-lg border p-4 transition-colors',
        'border-stone-200 bg-white dark:border-stone-700 dark:bg-stone-900',
        'hover:border-stone-300 dark:hover:border-stone-600',
        order.state === 'Served' && 'cursor-pointer',
        isBlocked && 'opacity-75'
      )}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm font-semibold text-stone-900 dark:text-stone-100">
              {order.id}
            </span>
            {(order.state === 'Pending' || order.state === 'InProgress') && (
              <Badge
                variant={order.priority === 1 ? 'default' : 'secondary'}
                className={cn(
                  order.priority === 1 &&
                    'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200'
                )}
              >
                {formatPriority(order.priority)}
              </Badge>
            )}
            {isBlocked && (
              <Badge className="bg-stone-200 text-stone-700 dark:bg-stone-600 dark:text-stone-200">
                {t('orderList.blocked')}
              </Badge>
            )}
            <Badge variant="outline" className="font-normal">
              {formatPickingType(order.pickingType)}
            </Badge>
          </div>
          <p className="text-sm font-medium text-stone-700 dark:text-stone-300">
            {order.client}
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {formatDate(order.receptionDate)}
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
          <span>
            {t('orderList.lines', { served: order.linesServed, total: order.linesTotal })}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {order.state === 'Pending' && (
          <Button
            size="sm"
            className="bg-amber-600 hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
            onClick={() => onTakeOrder?.(order.id)}
          >
            <Play className="size-4" />
            {t('orderList.take')}
          </Button>
        )}

        {order.state === 'InProgress' && isOwn && (
          <>
            <Button
              size="sm"
              className="bg-amber-600 hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
              onClick={() => onContinuePicking?.(order.id)}
            >
              <Package className="size-4" />
              {t('orderList.continuePicking')}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="border-teal-200 text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300 dark:hover:bg-teal-950/50"
              onClick={() => onReleaseOrder?.(order.id)}
            >
              <Unlock className="size-4" />
              {t('orderList.releaseOrder')}
            </Button>
          </>
        )}

        {order.state === 'Cancelled' && (
          <Button
            size="sm"
            variant="secondary"
            className="border-teal-200 text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300 dark:hover:bg-teal-950/50"
            onClick={() => onResendToPending?.(order.id)}
          >
            <RotateCcw className="size-4" />
            {t('orderList.resendToPending')}
          </Button>
        )}

        {canCancel && !isBlocked && (
          <Button
            size="sm"
            variant="destructive"
            className="ml-auto"
            onClick={() => onCancelOrder?.(order.id)}
          >
            <Trash2 className="size-4" />
            {t('orderList.cancel')}
          </Button>
        )}
      </div>
    </div>
  )
}
