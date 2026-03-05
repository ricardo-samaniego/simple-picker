import api from './api'
import type { Order, OrderListRow, OrderState } from '../sections/order-list/types'

export interface ListOrdersParams {
  state?: OrderState
  page?: number
  pageSize?: number
}

function toOrderListRow(order: Order): OrderListRow {
  const linesTotal = order.lines.length
  const linesServed = order.lines.filter((l) => l.quantityPicked >= l.quantity).length
  return { ...order, linesServed, linesTotal }
}

export async function listOrders(
  params: ListOrdersParams = {}
): Promise<{ orders: OrderListRow[]; hasMore: boolean }> {
  const { state, page = 0, pageSize = 20 } = params
  const res = await api.get<{ success: boolean; data: Order[] }>('/orders', {
    params: { state, page, pageSize },
  })
  if (!res.data.success) throw new Error('Failed to fetch orders')
  const all = res.data.data
  const take = (page + 1) * pageSize
  const hasMore = all.length > take
  const orders = (hasMore ? all.slice(0, take) : all).map(toOrderListRow)
  return { orders, hasMore }
}

export async function getOrder(orderId: string): Promise<Order | null> {
  try {
    const res = await api.get<{ success: boolean; data: Order }>(`/orders/${orderId}`)
    if (!res.data.success) return null
    return res.data.data
  } catch {
    return null
  }
}

export async function takeOrder(orderId: string, operatorId: string): Promise<void> {
  const res = await api.patch<{ success: boolean }>(`/orders/${orderId}`, {
    state: 'InProgress',
    reservedByOperatorId: operatorId,
  })
  if (!res.data.success) throw new Error('Failed to take order')
}

export async function releaseOrder(orderId: string): Promise<void> {
  const res = await api.patch<{ success: boolean }>(`/orders/${orderId}`, {
    state: 'Pending',
    reservedByOperatorId: null,
  })
  if (!res.data.success) throw new Error('Failed to release order')
}

export async function cancelOrder(orderId: string): Promise<void> {
  const res = await api.patch<{ success: boolean }>(`/orders/${orderId}`, {
    state: 'Cancelled',
    reservedByOperatorId: null,
    cancelledAt: new Date().toISOString(),
  })
  if (!res.data.success) throw new Error('Failed to cancel order')
}

export async function resendToPending(orderId: string): Promise<void> {
  const res = await api.patch<{ success: boolean }>(`/orders/${orderId}`, {
    state: 'Pending',
    reservedByOperatorId: null,
  })
  if (!res.data.success) throw new Error('Failed to resend order')
}

export async function serveOrder(orderId: string): Promise<void> {
  const res = await api.patch<{ success: boolean }>(`/orders/${orderId}`, {
    state: 'Served',
    reservedByOperatorId: null,
    servedAt: new Date().toISOString(),
  })
  if (!res.data.success) throw new Error('Failed to serve order')
}

export async function updateLineQuantityPicked(
  orderId: string,
  lineIndex: number
): Promise<void> {
  const order = await getOrder(orderId)
  if (!order) throw new Error('Order not found')
  const lines = [...order.lines]
  if (lineIndex < 0 || lineIndex >= lines.length) return
  const line = lines[lineIndex]
  if (line.quantityPicked >= line.quantity) return
  const newQuantityPicked = line.quantityPicked + 1
  lines[lineIndex] = { ...line, quantityPicked: newQuantityPicked }
  const res = await api.patch<{ success: boolean }>(`/orders/${orderId}`, { lines })
  if (!res.data.success) throw new Error('Failed to update line')
}

export async function getOrderIds(): Promise<Set<string>> {
  const { orders } = await listOrders({ pageSize: 10000 })
  return new Set(orders.map((o) => o.id))
}

export async function importOrders(orders: Order[]): Promise<void> {
  try {
    const res = await api.post<{ success: boolean; error?: { message?: string } }>('/orders', orders)
    if (!res.data.success) {
      const err = res.data.error
      throw new Error(err?.message || 'Failed to import orders')
    }
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'response' in err) {
      const axiosErr = err as { response?: { data?: { error?: { message?: string } } } }
      const msg = axiosErr.response?.data?.error?.message
      if (msg) throw new Error(msg)
    }
    throw err
  }
}
