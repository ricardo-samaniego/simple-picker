import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { PickingView } from './components'
import type { Order } from '../order-list/types'
import {
  getOrder,
  releaseOrder,
  serveOrder,
  updateLineQuantityPicked,
} from '../../services/orders'
import { getReferences, type Reference } from '../../services/references'
import { playBeepError, playBeepSuccess } from '../../lib/audio'

function findFirstIncompleteLineIndex(order: Order): number {
  const idx = order.lines.findIndex((l) => l.quantityPicked < l.quantity)
  return idx >= 0 ? idx : Math.max(0, order.lines.length - 1)
}

function findNextIncompleteLineIndex(order: Order, fromIndex: number): number | null {
  for (let i = fromIndex + 1; i < order.lines.length; i++) {
    const line = order.lines[i]
    if (line.quantityPicked < line.quantity) return i
  }
  return null
}

function validateScan(
  value: string,
  order: Order,
  currentLineIndex: number,
  references: Record<string, Reference>
): boolean {
  const trimmed = value.trim()
  if (!trimmed) return false

  const line = order.lines[currentLineIndex]
  if (!line) return false

  if (order.pickingType === 'byReference') {
    const ref = references[line.referenceId]
    if (trimmed === line.referenceId) return true
    if (ref?.ean && trimmed === ref.ean) return true
    return false
  }

  return trimmed === line.locationCode
}

export function PickingPage() {
  const { t } = useTranslation()
  const { orderId } = useParams<{ orderId: string }>()
  const navigate = useNavigate()
  const [order, setOrder] = useState<Order | null>(null)
  const [references, setReferences] = useState<Record<string, Reference>>({})
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [showOrderComplete, setShowOrderComplete] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!orderId) {
      navigate('/order-list', { replace: true })
      return
    }
    let cancelled = false
    setLoading(true)
    Promise.all([getOrder(orderId), getReferences()])
      .then(([ord, refs]) => {
        if (cancelled) return
        if (!ord) {
          navigate('/order-list', { replace: true })
          return
        }
        setOrder(ord)
        setReferences(refs)
        setCurrentLineIndex(findFirstIncompleteLineIndex(ord))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [orderId, navigate])

  const handleScan = useCallback(
    async (value: string) => {
      if (!orderId || !order) return
      const isValid = validateScan(value, order, currentLineIndex, references)
      if (!isValid) {
        playBeepError()
        toast.error(t('errors.invalidScan'))
        return
      }
      playBeepSuccess()
      try {
        await updateLineQuantityPicked(orderId, currentLineIndex)
        const updated = await getOrder(orderId)
        if (!updated) return
        setOrder(updated)
        const currentLine = updated.lines[currentLineIndex]
        const isCurrentLineComplete =
          currentLine && currentLine.quantityPicked >= currentLine.quantity

        if (isCurrentLineComplete) {
          const nextIdx = findNextIncompleteLineIndex(updated, currentLineIndex)
          if (nextIdx === null) {
            setShowOrderComplete(true)
          } else {
            setCurrentLineIndex(nextIdx)
          }
        }
      } catch {
        toast.error(t('errors.failedUpdatePick'))
      }
    },
    [orderId, order, currentLineIndex, references, t]
  )

  const handleOrderComplete = useCallback(async () => {
    if (!orderId) return
    try {
      await serveOrder(orderId)
      navigate('/order-list')
    } catch {
      toast.error(t('errors.failedCompleteOrder'))
    }
  }, [orderId, navigate, t])

  const handleBack = useCallback(async () => {
    if (!orderId || !order) return
    const hasPicking = order.lines.some((l) => l.quantityPicked > 0)
    if (!hasPicking) {
      try {
        await releaseOrder(orderId)
      } catch {
        toast.error(t('errors.failedReleaseOrder'))
      }
    }
    navigate('/order-list')
  }, [orderId, order, navigate, t])

  const isReadOnly = order?.state === 'Served'
  const effectiveCurrentLineIndex = isReadOnly
    ? -1
    : order && order.lines.length > 0
      ? currentLineIndex
      : 0

  if (!orderId || loading) {
    return null
  }

  if (!order) {
    return null
  }

  return (
    <PickingView
      order={order}
      references={references}
      currentLineIndex={effectiveCurrentLineIndex}
      showOrderComplete={showOrderComplete}
      readOnly={isReadOnly}
      onScan={isReadOnly ? undefined : handleScan}
      onOrderComplete={handleOrderComplete}
      onBack={handleBack}
    />
  )
}
