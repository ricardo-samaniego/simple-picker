import { useTranslation } from 'react-i18next'
import type { OrderLine, Reference } from '../types'
import { cn } from '../../../lib/utils'
import { Check } from 'lucide-react'

type LineStatus = 'completed' | 'current' | 'pending'

interface PickingLineCardProps {
  line: OrderLine
  reference: Reference
  status: LineStatus
}

export function PickingLineCard({
  line,
  reference,
  status,
}: PickingLineCardProps) {
  const { t } = useTranslation()
  return (
    <div
      className={cn(
        'flex items-center gap-4 rounded-lg border p-4 transition-colors',
        status === 'completed' && 'border-teal-200 bg-teal-50/50 dark:border-teal-800 dark:bg-teal-950/30',
        status === 'current' && 'border-amber-300 bg-amber-50/80 ring-2 ring-amber-400/50 dark:border-amber-700 dark:bg-amber-950/40 dark:ring-amber-500/30',
        status === 'pending' && 'border-stone-200 bg-white dark:border-stone-700 dark:bg-stone-900'
      )}
    >
      <div className="relative shrink-0">
        <img
          src={reference.imageUrl || 'https://placehold.co/96x96/f5f5f4/78716c?text=—'}
          alt={reference.description}
          className="size-16 rounded-lg object-cover sm:size-20"
        />
        {status === 'completed' && (
          <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-teal-500 text-white">
            <Check className="size-3" strokeWidth={3} />
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-medium text-stone-900 dark:text-stone-100">
          {reference.description}
        </p>
        <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
          {reference.id}
        </p>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          {t('picking.location')}: {line.locationCode}
        </p>
      </div>

      <div className="shrink-0 text-right">
        <p className="text-lg font-semibold text-stone-900 dark:text-stone-100">
          {line.quantityPicked}/{line.quantity}
        </p>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          {t('picking.servedOrdered')}
        </p>
      </div>
    </div>
  )
}
