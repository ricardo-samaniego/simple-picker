import * as React from 'react'
import { ChevronDown, Globe, KeyRound, LogOut } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar'
import { cn } from '../../lib/utils'

export interface UserMenuProps {
  user: {
    name: string
    avatarUrl?: string
  }
  language?: 'en' | 'es' | 'pt'
  onLanguageChange?: (lang: 'en' | 'es' | 'pt') => void
  onPasswordChange?: () => void
  onLogout?: () => void
  className?: string
}

const languageLabels: Record<'en' | 'es' | 'pt', string> = {
  en: 'English',
  es: 'Español',
  pt: 'Português',
}

export function UserMenu({
  user,
  language = 'en',
  onLanguageChange,
  onPasswordChange,
  onLogout,
  className,
}: UserMenuProps) {
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          'flex items-center gap-2 rounded-lg px-2 py-1.5 outline-none transition-colors',
          'hover:bg-stone-100 dark:hover:bg-stone-800',
          'focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2',
          className
        )}
      >
        <Avatar className="size-8">
          {user.avatarUrl && <AvatarImage src={user.avatarUrl} alt={user.name} />}
          <AvatarFallback className="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200 font-medium text-sm">
            {initials}
          </AvatarFallback>
        </Avatar>
        <span className="max-w-[120px] truncate text-sm font-medium text-stone-700 dark:text-stone-300 hidden sm:inline">
          {user.name}
        </span>
        <ChevronDown className="size-4 text-stone-500 dark:text-stone-400 shrink-0" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-normal">
          <p className="text-sm font-medium">{user.name}</p>
          <p className="text-xs text-stone-500 dark:text-stone-400 truncate">
            Operator
          </p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Globe className="size-4" />
            Language
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {(['en', 'es', 'pt'] as const).map((lang) => (
              <DropdownMenuItem
                key={lang}
                onClick={() => onLanguageChange?.(lang)}
                className={language === lang ? 'bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300' : undefined}
              >
                {languageLabels[lang]}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem onClick={onPasswordChange}>
          <KeyRound className="size-4" />
          Password change
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onLogout} variant="destructive">
          <LogOut className="size-4" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
