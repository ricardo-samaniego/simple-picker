/**
 * Picking View section types
 */

export type PickingType = 'byReference' | 'byLocation'

export type LineStatus = 'completed' | 'current' | 'inProgress' | 'pending'

export interface Reference {
  id: string
  description: string
  imageUrl?: string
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
  priority: number
  comments: string
  pickingType: PickingType
  lines: OrderLine[]
}

export interface PickingViewProps {
  /** The order being picked */
  order: Order
  /** Lookup of references by ID (for product image, description) */
  references: Record<string, Reference>
  /** Index of the current line (0-based); scan targets this line */
  currentLineIndex: number
  /** Whether a scan-error pop-up is visible */
  showScanError: boolean
  /** Whether the order-complete confirmation pop-up is visible (last line done) */
  showOrderComplete: boolean

  /** Called when a barcode is scanned (value entered + Enter). Parent validates and updates state or sets showScanError. */
  onScan?: (value: string) => void
  /** Called when user acknowledges the scan-error pop-up */
  onDismissScanError: () => void
  /** Called when user confirms order complete (last line done) */
  onOrderComplete: () => void
  /** Called when user taps Back — leaves picking view, returns to order list */
  onBack: () => void
}
