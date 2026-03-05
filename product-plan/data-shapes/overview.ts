// =============================================================================
// UI Data Shapes — Combined Reference
//
// These types define the data that UI components expect to receive as props.
// They are a frontend contract, not a database schema. How you model, store,
// and fetch this data is an implementation decision.
// =============================================================================

// -----------------------------------------------------------------------------
// From: sections/order-list
// -----------------------------------------------------------------------------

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
}

export interface OrderListRow extends Order {
  linesServed: number
  linesTotal: number
}

// -----------------------------------------------------------------------------
// From: sections/picking-view
// -----------------------------------------------------------------------------

export type LineStatus = 'completed' | 'current' | 'inProgress' | 'pending'

export interface PickingViewReference {
  id: string
  description: string
  imageUrl?: string
}

export interface PickingViewOrder {
  id: string
  client: string
  priority: number
  comments: string
  pickingType: PickingType
  lines: OrderLine[]
}

// -----------------------------------------------------------------------------
// From: sections/dashboard
// -----------------------------------------------------------------------------

export interface DashboardStats {
  ordersPending: number
  ordersCompletedToday: number
  ordersCancelledToday: number
  ordersReceivedToday: number
}

export interface NavCard {
  title: string
  description: string
  href: string
}
