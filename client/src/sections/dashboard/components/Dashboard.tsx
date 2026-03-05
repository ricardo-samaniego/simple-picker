import { useTranslation } from 'react-i18next'
import type { DashboardProps } from '../types'
import { ListTodo, Upload } from 'lucide-react'

export function Dashboard({ stats, navigationCards, onNavigate }: DashboardProps) {
  const { t } = useTranslation()
  const cardIcons: Record<string, typeof ListTodo> = {
    [t('dashboard.orderList')]: ListTodo,
    [t('dashboard.orderImport')]: Upload,
  }
  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-xl font-semibold text-stone-900 dark:text-stone-100">
          {t('dashboard.title')}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          {t('dashboard.subtitle')}
        </p>
      </div>

      {/* Navigation cards — side by side on single row */}
      <div className="grid grid-cols-2 gap-4">
        {navigationCards.map((card) => {
          const Icon = cardIcons[card.title] ?? ListTodo
          return (
            <div
              key={card.href}
              role="button"
              tabIndex={0}
              className="flex flex-col gap-3 rounded-lg border border-stone-200 p-4 cursor-pointer transition-colors hover:border-amber-300 hover:bg-amber-50/50 dark:border-stone-700 dark:hover:border-amber-700 dark:hover:bg-amber-950/20"
              onClick={() => onNavigate?.(card.href)}
              onKeyDown={(e) =>
                (e.key === 'Enter' || e.key === ' ') && onNavigate?.(card.href)
              }
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="font-semibold text-stone-900 dark:text-stone-100">
                  {card.title}
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400">
                  {card.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Stats card — 2×2 matrix */}
      <div className="rounded-lg border border-stone-200 dark:border-stone-700">
        <div className="p-4">
          <p className="mb-3 text-sm font-medium text-stone-500 dark:text-stone-400">
            {t('dashboard.warehouseProgress')}
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-stone-50 p-3 dark:bg-stone-900/50">
              <p className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {stats.ordersPending}
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                {t('dashboard.ordersPending')}
              </p>
            </div>
            <div className="rounded-lg bg-stone-50 p-3 dark:bg-stone-900/50">
              <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                {stats.ordersCompletedToday}
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                {t('dashboard.completedToday')}
              </p>
            </div>
            <div className="rounded-lg bg-stone-50 p-3 dark:bg-stone-900/50">
              <p className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {stats.ordersCancelledToday}
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                {t('dashboard.cancelledToday')}
              </p>
            </div>
            <div className="rounded-lg bg-stone-50 p-3 dark:bg-stone-900/50">
              <p className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {stats.ordersReceivedToday}
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                {t('dashboard.receivedToday')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
