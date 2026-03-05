import api from './api'

export interface User {
  id: string
  username: string
  displayName: string
  profile: 'operator' | 'administrator'
}

interface LoginPayload {
  username: string
  password: string
}

interface ChangePasswordPayload {
  currentPassword: string
  newPassword: string
}

export async function login(payload: LoginPayload): Promise<User> {
  const res = await api.post<{ success: boolean; data: User }>('/auth/login', payload)
  if (!res.data.success || !res.data.data) {
    throw new Error('Login failed')
  }
  return res.data.data
}

export async function logout(): Promise<void> {
  await api.post('/auth/logout')
}

export async function getMe(): Promise<User | null> {
  try {
    const res = await api.get<{ success: boolean; data: User }>('/auth/me')
    if (res.data.success && res.data.data) {
      return res.data.data
    }
    return null
  } catch {
    return null
  }
}

export async function changePassword(payload: ChangePasswordPayload): Promise<void> {
  const res = await api.post<{ success: boolean }>('/auth/change-password', payload)
  if (!res.data.success) {
    throw new Error('Password change failed')
  }
}
