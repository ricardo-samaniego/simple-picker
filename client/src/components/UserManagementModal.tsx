import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'
import { Button } from './ui/button'
import * as usersService from '../services/users'
import type { User } from '../services/auth'
import type { CreateUserPayload } from '../services/users'
import { cn } from '../lib/utils'

const inputClasses =
  'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 shadow-sm outline-none transition-colors focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-100 dark:focus:border-amber-500'

interface UserManagementModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function UserManagementModal({ open, onOpenChange }: UserManagementModalProps) {
  const { t } = useTranslation()
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [mode, setMode] = useState<'list' | 'add' | 'edit'>('list')
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [formData, setFormData] = useState<CreateUserPayload>({
    username: '',
    displayName: '',
    password: '',
    profile: 'operator',
  })
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fetchUsers = useCallback(async () => {
    if (!open) return
    setIsLoading(true)
    try {
      const data = await usersService.listUsers()
      setUsers(data)
      setError(null)
    } catch {
      setError(t('userManagement.failedLoad'))
    } finally {
      setIsLoading(false)
    }
  }, [open, t])

  useEffect(() => {
    if (open) {
      fetchUsers()
      setMode('list')
      setEditingUser(null)
    }
  }, [open, fetchUsers])

  const handleAdd = () => {
    setMode('add')
    setFormData({
      username: '',
      displayName: '',
      password: '',
      profile: 'operator',
    })
    setFormError(null)
  }

  const handleEdit = (user: User) => {
    setMode('edit')
    setEditingUser(user)
    setFormData({
      username: user.username,
      displayName: user.displayName,
      password: '',
      profile: user.profile,
    })
    setFormError(null)
  }

  const handleBack = () => {
    setMode('list')
    setEditingUser(null)
    setFormError(null)
  }

  const handleSubmitAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError(null)
    if (formData.password.length < 8) {
      setFormError(t('passwordChange.passwordTooShort'))
      return
    }
    setIsSubmitting(true)
    try {
      await usersService.createUser(formData)
      fetchUsers()
      handleBack()
    } catch (err: unknown) {
      const axErr = err as { response?: { data?: { error?: { message?: string } } } }
      setFormError(axErr?.response?.data?.error?.message ?? t('userManagement.failedCreate'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSubmitEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingUser) return
    setFormError(null)
    if (formData.password && formData.password.length < 8) {
      setFormError(t('passwordChange.passwordTooShort'))
      return
    }
    setIsSubmitting(true)
    try {
      await usersService.updateUser(editingUser.id, {
        displayName: formData.displayName,
        profile: formData.profile,
        ...(formData.password ? { password: formData.password } : {}),
      })
      fetchUsers()
      handleBack()
    } catch (err: unknown) {
      const axErr = err as { response?: { data?: { error?: { message?: string } } } }
      setFormError(axErr?.response?.data?.error?.message ?? t('userManagement.failedUpdate'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (user: User) => {
    if (!window.confirm(t('userManagement.deleteConfirm', { displayName: user.displayName, username: user.username }))) return
    try {
      await usersService.deleteUser(user.id)
      fetchUsers()
    } catch (err: unknown) {
      const axErr = err as { response?: { data?: { error?: { message?: string } } } }
      setError(axErr?.response?.data?.error?.message ?? t('userManagement.failedDelete'))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t('userManagement.title')}</DialogTitle>
        </DialogHeader>

        {mode === 'list' && (
          <div className="flex flex-col gap-4">
            {error && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">
                {error}
              </p>
            )}
            {isLoading ? (
              <p className="text-sm text-stone-500">{t('common.loading')}</p>
            ) : (
              <>
                <div className="flex justify-end">
                  <Button size="sm" onClick={handleAdd}>
                    {t('userManagement.addUser')}
                  </Button>
                </div>
                <div className="flex flex-col gap-1">
                  {users.map((u) => (
                    <div
                      key={u.id}
                      className="flex items-center justify-between rounded-lg border border-stone-200 px-3 py-2 dark:border-stone-700"
                    >
                      <div>
                        <p className="text-sm font-medium text-stone-900 dark:text-stone-100">
                          {u.displayName}
                        </p>
                        <p className="text-xs text-stone-500 dark:text-stone-400">
                          {u.username} · {u.profile}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(u)}
                        >
                          {t('userManagement.edit')}
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(u)}
                        >
                          {t('userManagement.delete')}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {(mode === 'add' || mode === 'edit') && (
          <form
            onSubmit={mode === 'add' ? handleSubmitAdd : handleSubmitEdit}
            className="flex flex-col gap-4"
          >
            {formError && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">
                {formError}
              </p>
            )}
            <div>
              <label className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300">
                {t('userManagement.username')}
              </label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData((d) => ({ ...d, username: e.target.value }))}
                className={cn(inputClasses, mode === 'edit' && 'bg-stone-100 dark:bg-stone-800')}
                disabled={mode === 'edit'}
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300">
                {t('userManagement.displayName')}
              </label>
              <input
                type="text"
                value={formData.displayName}
                onChange={(e) => setFormData((d) => ({ ...d, displayName: e.target.value }))}
                className={inputClasses}
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300">
                {t('userManagement.password')} {mode === 'edit' && t('userManagement.passwordHint')}
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData((d) => ({ ...d, password: e.target.value }))}
                className={inputClasses}
                required={mode === 'add'}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300">
                {t('userManagement.profile')}
              </label>
              <select
                value={formData.profile}
                onChange={(e) =>
                  setFormData((d) => ({
                    ...d,
                    profile: e.target.value as 'operator' | 'administrator',
                  }))
                }
                className={inputClasses}
              >
                <option value="operator">{t('userManagement.operator')}</option>
                <option value="administrator">{t('userManagement.administrator')}</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={handleBack}>
                {t('common.back')}
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? t('userManagement.saving') : mode === 'add' ? t('userManagement.createUser') : t('userManagement.save')}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
