import { useEffect, useRef } from 'react'
import type { PickingViewProps } from '../types'
import { PickingLineCard } from './PickingLineCard'

type LineStatus = 'completed' | 'current' | 'pending'
import { cn } from '../../../lib/utils'
import { Button } from '../../../components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../../../components/ui/dialog'
import { ArrowLeft, AlertTriangle, Check } from 'lucide-react'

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

function formatPriority(priority: number): string {
  const labels: Record<number, string> = {
    1: 'High',
    2: 'Medium',
    3: 'Low',
  }
  return labels[priority] ?? `P${priority}`
}

export function PickingView({
  order,
  references,
  currentLineIndex,
  showScanError,
  showOrderComplete,
  onScan,
  onDismissScanError,
  onOrderComplete,
  onBack,
}: PickingViewProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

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
              Priority: {formatPriority(order.priority)}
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
            Back
          </Button>
        </div>
      </div>

      {/* Hidden input for barcode scanner (keyboard wedge) */}
      <input
        ref={inputRef}
        type="text"
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        aria-label="Barcode scan input"
        className="absolute -left-[9999px] opacity-0"
        onKeyDown={handleKeyDown}
      />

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

      {/* Scan error dialog */}
      <Dialog open={showScanError} onOpenChange={(open) => !open && onDismissScanError()}>
        <DialogContent showCloseButton={false} className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400">
                <AlertTriangle className="size-5" />
              </span>
              <div>
                <DialogTitle>Invalid scan</DialogTitle>
                <DialogDescription>
                  The scanned barcode does not match the current line. Please scan the correct product or location.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={onDismissScanError} className="w-full sm:w-auto">
              Acknowledge
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Order complete dialog */}
      <Dialog open={showOrderComplete} onOpenChange={(open) => !open && onOrderComplete()}>
        <DialogContent showCloseButton={false} className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-teal-100 text-teal-600 dark:bg-teal-900/40 dark:text-teal-400">
                <Check className="size-5" />
              </span>
              <div>
                <DialogTitle>Order complete</DialogTitle>
                <DialogDescription>
                  All items have been picked. You will return to the order list.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={onOrderComplete}
              className="w-full bg-amber-600 hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500 sm:w-auto"
            >
              OK
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
