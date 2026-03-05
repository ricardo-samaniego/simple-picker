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
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString(undefined, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatPriority(priority: number): string {
  const labels: Record<number, string> = {
    1: 'High',
    2: 'Medium',
    3: 'Low',
  }
  return labels[priority] ?? `P${priority}`
}

export function OrderListRow({
  order,
  currentOperatorId,
  onTakeOrder,
  onContinuePicking,
  onReleaseOrder,
  onCancelOrder,
  onResendToPending,
}: OrderListRowProps) {
  const isOwn = order.reservedByOperatorId === currentOperatorId
  const isBlocked =
    order.state === 'InProgress' &&
    order.reservedByOperatorId !== null &&
    !isOwn

  const canCancel =
    order.state !== 'Served' && order.state !== 'Cancelled'

  return (
    <div
      className={cn(
        'flex flex-col gap-3 rounded-lg border p-4 transition-colors',
        'border-stone-200 bg-white dark:border-stone-700 dark:bg-stone-900',
        'hover:border-stone-300 dark:hover:border-stone-600',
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
                Blocked
              </Badge>
            )}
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
            {order.linesServed}/{order.linesTotal} lines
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
            Take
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
              Continue picking
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="border-teal-200 text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300 dark:hover:bg-teal-950/50"
              onClick={() => onReleaseOrder?.(order.id)}
            >
              <Unlock className="size-4" />
              Release order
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
            Resend to Pending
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
            Cancel
          </Button>
        )}
      </div>
    </div>
  )
}
