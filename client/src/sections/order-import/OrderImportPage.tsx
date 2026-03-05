import { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { OrderImport } from './components/OrderImport'
import { validateImportJson } from './validateImportJson'
import { getOrderIds, importOrders } from '../../services/orders'
import { mergeReferences } from '../../services/references'
import type { ImportStatus } from './types'

export function OrderImportPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [status, setStatus] = useState<ImportStatus>('idle')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | undefined>()
  const [errorMessage, setErrorMessage] = useState<string | undefined>()

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file)
    setStatus('fileSelected')
    setErrorMessage(undefined)
    setSuccessMessage(undefined)
  }, [])

  const handleFileClear = useCallback(() => {
    setSelectedFile(null)
    setStatus('idle')
    setErrorMessage(undefined)
    setSuccessMessage(undefined)
  }, [])

  const handleImport = useCallback(async () => {
    if (!selectedFile) return
    setStatus('importing')

    try {
      const text = await selectedFile.text()
      let parsed: unknown
      try {
        parsed = JSON.parse(text)
      } catch {
        setStatus('error')
        setErrorMessage(t('import.invalidJson'))
        return
      }

      const existingIds = await getOrderIds()
      const result = validateImportJson(parsed, existingIds)
      if (!result.ok) {
        setStatus('error')
        setErrorMessage(result.error)
        return
      }

      await mergeReferences(result.payload.references)
      await importOrders(result.payload.orders)

      const count = result.payload.orders.length
      setSuccessMessage(count === 1 ? t('import.orderImported') : t('import.ordersImported', { count }))
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setErrorMessage(err instanceof Error ? err.message : t('errors.unexpected'))
    }
  }, [selectedFile, t])

  const handleSuccessAcknowledge = useCallback(() => {
    navigate('/order-list')
  }, [navigate])

  const handleErrorDismiss = useCallback(() => {
    setSelectedFile(null)
    setStatus('idle')
    setErrorMessage(undefined)
  }, [])

  return (
    <OrderImport
      status={status}
      selectedFileName={selectedFile?.name}
      successMessage={successMessage}
      errorMessage={errorMessage}
      onFileSelect={handleFileSelect}
      onFileClear={handleFileClear}
      onImport={handleImport}
      onSuccessAcknowledge={handleSuccessAcknowledge}
      onErrorDismiss={handleErrorDismiss}
    />
  )
}
