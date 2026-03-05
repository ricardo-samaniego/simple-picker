import api from './api'

export interface Reference {
  id: string
  description: string
  imageUrl?: string
  ean?: string
}

export async function getReferences(): Promise<Record<string, Reference>> {
  const res = await api.get<{ success: boolean; data: Record<string, Reference> }>(
    '/references'
  )
  if (!res.data.success) throw new Error('Failed to fetch references')
  return res.data.data
}

export async function mergeReferences(
  refs: Record<string, Reference>
): Promise<void> {
  const res = await api.post<{ success: boolean }>('/references/merge', {
    references: refs,
  })
  if (!res.data.success) throw new Error('Failed to merge references')
}
