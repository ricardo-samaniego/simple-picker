import api from './api'
import type { User } from './auth'

export interface CreateUserPayload {
  username: string
  displayName: string
  password: string
  profile: 'operator' | 'administrator'
}

export interface UpdateUserPayload {
  displayName?: string
  password?: string
  profile?: 'operator' | 'administrator'
}

export async function listUsers(): Promise<User[]> {
  const res = await api.get<{ success: boolean; data: User[] }>('/users')
  if (!res.data.success) throw new Error('Failed to fetch users')
  return res.data.data
}

export async function createUser(payload: CreateUserPayload): Promise<User> {
  const res = await api.post<{ success: boolean; data: User }>('/users', payload)
  if (!res.data.success) throw new Error('Failed to create user')
  return res.data.data
}

export async function updateUser(id: string, payload: UpdateUserPayload): Promise<User> {
  const res = await api.patch<{ success: boolean; data: User }>(`/users/${id}`, payload)
  if (!res.data.success) throw new Error('Failed to update user')
  return res.data.data
}

export async function deleteUser(id: string): Promise<void> {
  const res = await api.delete<{ success: boolean }>(`/users/${id}`)
  if (!res.data.success) throw new Error('Failed to delete user')
}
