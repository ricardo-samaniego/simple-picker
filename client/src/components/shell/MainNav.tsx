import * as React from 'react'
import { useTranslation } from 'react-i18next'
import { Package } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface MainNavProps {
  appName?: string
  homeHref?: string
  onNavigate?: (href: string) => void
  className?: string
}

export function MainNav({
  appName: appNameProp,
  homeHref = '/',
  onNavigate,
  className,
}: MainNavProps) {
  const { t } = useTranslation()
  const appName = appNameProp ?? t('nav.appName')

  const handleClick = (e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(homeHref)
    }
  }

  return (
    <a
      href={homeHref}
      onClick={handleClick}
      className={cn(
        'flex items-center gap-2 font-semibold text-stone-900 dark:text-stone-100',
        'hover:text-amber-600 dark:hover:text-amber-400 transition-colors',
        className
      )}
    >
      <span className="flex size-9 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400">
        <Package className="size-5" />
      </span>
      <span className="text-lg">{appName}</span>
    </a>
  )
}
