import * as React from 'react'
import { createContext, useContext, useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as authService from '../services/auth'
import type { User } from '../services/auth'
import { setOnUnauthenticated } from '../services/api'

interface AuthContextValue {
  user: User | null
  isLoading: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  const refreshUser = useCallback(async () => {
    try {
      const u = await authService.getMe()
      setUser(u)
    } catch {
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshUser()
  }, [refreshUser])

  useEffect(() => {
    setOnUnauthenticated(() => {
      setUser(null)
      navigate('/login', { replace: true })
    })
  }, [navigate])

  const login = useCallback(
    async (username: string, password: string) => {
      const u = await authService.login({ username, password })
      setUser(u)
      navigate('/', { replace: true })
    },
    [navigate]
  )

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } finally {
      setUser(null)
      navigate('/login', { replace: true })
    }
  }, [navigate])

  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      await authService.changePassword({ currentPassword, newPassword })
    },
    []
  )

  const value: AuthContextValue = {
    user,
    isLoading,
    login,
    logout,
    changePassword,
    refreshUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
