import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import type { PickingViewProps } from '../types'
import { PickingLineCard } from './PickingLineCard'
import { Button } from '../../../components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../../../components/ui/dialog'
import { ArrowLeft, Check } from 'lucide-react'

type LineStatus = 'completed' | 'current' | 'pending'

function getLineStatus(
  lineIndex: number,
  currentLineIndex: number,
  quantityPicked: number,
  quantity: number
): LineStatus {
  if (quantityPicked >= quantity) return 'completed'
  if (lineIndex === currentLineIndex) return 'current'
  return 'pending'
}

export function PickingView({
  order,
  references,
  currentLineIndex,
  showOrderComplete,
  readOnly = false,
  onScan,
  onOrderComplete,
  onBack,
}: PickingViewProps) {
  const { t } = useTranslation()
  const inputRef = useRef<HTMLInputElement>(null)

  const formatPriority = (priority: number) => {
    const labels: Record<number, string> = {
      1: t('orderList.high'),
      2: t('orderList.medium'),
      3: t('orderList.low'),
    }
    return labels[priority] ?? `P${priority}`
  }

  const formatPickingType = (pickingType: 'byReference' | 'byLocation') =>
    pickingType === 'byReference' ? t('picking.scanProduct') : t('picking.scanLocation')

  useEffect(() => {
    if (!readOnly) inputRef.current?.focus()
  }, [readOnly])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onScan) {
      const value = (e.target as HTMLInputElement).value.trim()
      if (value) {
        onScan(value)
        ;(e.target as HTMLInputElement).value = ''
      }
    }
  }

  return (
    <div className="flex min-h-0 flex-col">
      {/* Order metadata header */}
      <div className="shrink-0 border-b border-stone-200 bg-stone-50 px-4 py-3 dark:border-stone-800 dark:bg-stone-900/50">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-sm font-semibold text-stone-900 dark:text-stone-100">
              {order.id}
            </p>
            <p className="font-medium text-stone-700 dark:text-stone-300">
              {order.client}
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {t('picking.priority')}: {formatPriority(order.priority)}
              {' · '}
              {formatPickingType(order.pickingType)}
              {order.comments && ` · ${order.comments}`}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="shrink-0 border-stone-300 dark:border-stone-600"
            onClick={onBack}
          >
            <ArrowLeft className="size-4" />
            {t('common.back')}
          </Button>
        </div>
      </div>

      {/* Hidden input for barcode scanner (keyboard wedge) — only in active picking mode */}
      {!readOnly && (
        <input
          ref={inputRef}
          type="text"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          aria-label={t('picking.barcodeLabel')}
          className="absolute -left-[9999px] opacity-0"
          onKeyDown={handleKeyDown}
        />
      )}

      {/* Scrollable line cards */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-3">
          {order.lines.map((line, index) => {
            const reference = references[line.referenceId]
            const status = getLineStatus(
              index,
              currentLineIndex,
              line.quantityPicked,
              line.quantity
            )
            return (
              <PickingLineCard
                key={`${line.referenceId}-${line.locationCode}-${index}`}
                line={line}
                reference={reference || { id: line.referenceId, description: line.referenceId }}
                status={status}
              />
            )
          })}
        </div>
      </div>

      {!readOnly && (
      <Dialog open={showOrderComplete} onOpenChange={(open) => !open && onOrderComplete()}>
        <DialogContent showCloseButton={false} className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-teal-100 text-teal-600 dark:bg-teal-900/40 dark:text-teal-400">
                <Check className="size-5" />
              </span>
              <div>
                <DialogTitle>{t('picking.orderComplete')}</DialogTitle>
                <DialogDescription>
                  {t('picking.orderCompleteDesc')}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={onOrderComplete}
              className="w-full bg-amber-600 hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500 sm:w-auto"
            >
              {t('common.ok')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      )}
    </div>
  )
}
