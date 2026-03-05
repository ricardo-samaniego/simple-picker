/**
 * Order List section types
 */

export type OrderState = 'Pending' | 'InProgress' | 'Served' | 'Cancelled'
export type PickingType = 'byReference' | 'byLocation'

export interface Reference {
  id: string
  description: string
  ean?: string
  imageUrl?: string
  comments?: string
  variant?: string
}

export interface OrderLine {
  referenceId: string
  quantity: number
  quantityPicked: number
  locationCode: string
}

export interface Order {
  id: string
  client: string
  receptionDate: string
  priority: number
  comments: string
  state: OrderState
  pickingType: PickingType
  reservedByOperatorId: string | null
  lines: OrderLine[]
  /** ISO date string, set when state becomes Served */
  servedAt?: string
  /** ISO date string, set when state becomes Cancelled */
  cancelledAt?: string
}

/** Summary row for the order list (linesServed/linesTotal derived) */
export interface OrderListRow extends Order {
  linesServed: number
  linesTotal: number
}

export interface OrderListProps {
  /** Orders grouped or filtered by active tab */
  orders: OrderListRow[]
  /** Active tab: Pending | InProgress | Served | Cancelled */
  activeTab: OrderState
  /** Current signed-in operator ID (to detect own vs blocked orders) */
  currentOperatorId: string
  /** Whether more orders can be loaded (for infinite scroll) */
  hasMore: boolean
  /** Whether orders are currently loading */
  isLoading: boolean

  /** Called when user selects a tab */
  onTabChange: (state: OrderState) => void
  /** Called when user scrolls to bottom (load more) */
  onLoadMore: () => void

  /** Take a pending order — reserve and navigate to Picking View */
  onTakeOrder: (orderId: string) => void
  /** Continue picking an in-progress order reserved by current operator */
  onContinuePicking: (orderId: string) => void
  /** Release an in-progress order (free for others) */
  onReleaseOrder: (orderId: string) => void
  /** Cancel a non-served, non-cancelled order */
  onCancelOrder: (orderId: string) => void
  /** Resend a cancelled order to Pending */
  onResendToPending: (orderId: string) => void
  /** View a served order (read-only picking view) */
  onViewOrder?: (orderId: string) => void
}
