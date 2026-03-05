import * as React from 'react'
import { MainNav } from './MainNav'
import { UserMenu } from './UserMenu'

export interface AppShellProps {
  children: React.ReactNode
  navigationItems?: Array<{ label: string; href: string; isActive?: boolean }>
  user?: { id: string; name: string; avatarUrl?: string; profile?: 'operator' | 'administrator' }
  onNavigate?: (href: string) => void
  onLogout?: () => void
  onPasswordChange?: () => void
  onManageUsers?: () => void
}

export function AppShell({
  children,
  user = { id: '', name: 'Operator', profile: 'operator' },
  onNavigate,
  onLogout,
  onPasswordChange,
  onManageUsers,
}: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 dark:bg-stone-950">
      {/* Minimal header */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-4 border-b border-stone-200 bg-white px-4 dark:border-stone-800 dark:bg-stone-900">
        <MainNav onNavigate={onNavigate} />
        <UserMenu
          user={user}
          onPasswordChange={onPasswordChange}
          onManageUsers={onManageUsers}
          onLogout={onLogout}
        />
      </header>

      {/* Content area */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
