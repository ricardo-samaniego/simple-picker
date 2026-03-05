import type { DashboardProps } from '../types'
import { Card, CardContent } from '../../../components/ui/card'
import { ListTodo, Upload } from 'lucide-react'

const CARD_ICONS: Record<string, typeof ListTodo> = {
  'Order List': ListTodo,
  'Order Import': Upload,
}

export function Dashboard({ stats, navigationCards, onNavigate }: DashboardProps) {
  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-xl font-semibold text-stone-900 dark:text-stone-100">
          Dashboard
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          Warehouse progress and quick access
        </p>
      </div>

      {/* Navigation cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {navigationCards.map((card) => {
          const Icon = CARD_ICONS[card.title] ?? ListTodo
          return (
            <Card
              key={card.href}
              className="cursor-pointer border-stone-200 transition-colors hover:border-amber-300 hover:bg-amber-50/50 dark:border-stone-700 dark:hover:border-amber-700 dark:hover:bg-amber-950/20"
              onClick={() => onNavigate?.(card.href)}
            >
              <CardContent className="flex flex-col gap-3 p-4">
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
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Stats card — 2×2 matrix */}
      <Card className="border-stone-200 dark:border-stone-700">
        <CardContent className="p-4">
          <p className="mb-3 text-sm font-medium text-stone-500 dark:text-stone-400">
            Warehouse progress
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-stone-50 p-3 dark:bg-stone-900/50">
              <p className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {stats.ordersPending}
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Orders pending
              </p>
            </div>
            <div className="rounded-lg bg-stone-50 p-3 dark:bg-stone-900/50">
              <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                {stats.ordersCompletedToday}
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Completed today
              </p>
            </div>
            <div className="rounded-lg bg-stone-50 p-3 dark:bg-stone-900/50">
              <p className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {stats.ordersCancelledToday}
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Cancelled today
              </p>
            </div>
            <div className="rounded-lg bg-stone-50 p-3 dark:bg-stone-900/50">
              <p className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {stats.ordersReceivedToday}
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Received today
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
