import type { Order, OrderLine, PickingType } from '../order-list/types'
import type { Reference } from '../order-list/types'

export interface ImportPayload {
  orders: Order[]
  references: Record<string, Reference>
}

type ValidationResult =
  | { ok: true; payload: ImportPayload }
  | { ok: false; error: string }

const VALID_PICKING_TYPES: PickingType[] = ['byReference', 'byLocation']

export function validateImportJson(
  raw: unknown,
  existingOrderIds: Set<string>
): ValidationResult {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return { ok: false, error: 'Not a valid JSON object.' }
  }

  const data = raw as Record<string, unknown>

  // --- Validate references ---
  if (!('references' in data)) {
    return { ok: false, error: 'Missing required field: references' }
  }
  if (typeof data.references !== 'object' || data.references === null || Array.isArray(data.references)) {
    return { ok: false, error: 'Field "references" must be an object.' }
  }

  const rawRefs = data.references as Record<string, unknown>
  const references: Record<string, Reference> = {}

  for (const [key, refRaw] of Object.entries(rawRefs)) {
    if (typeof refRaw !== 'object' || refRaw === null || Array.isArray(refRaw)) {
      return { ok: false, error: `Reference "${key}" must be an object.` }
    }
    const ref = refRaw as Record<string, unknown>
    if (typeof ref.id !== 'string' || ref.id.trim() === '') {
      return { ok: false, error: `Reference "${key}" missing required field: id` }
    }
    if (typeof ref.description !== 'string' || ref.description.trim() === '') {
      return { ok: false, error: `Reference "${key}" missing required field: description` }
    }
    references[key] = {
      id: ref.id,
      description: ref.description,
      imageUrl: typeof ref.imageUrl === 'string' ? ref.imageUrl : '',
      ...(typeof ref.ean === 'string' ? { ean: ref.ean } : {}),
      ...(typeof ref.comments === 'string' ? { comments: ref.comments } : {}),
      ...(typeof ref.variant === 'string' ? { variant: ref.variant } : {}),
    }
  }

  // --- Validate orders ---
  if (!('orders' in data)) {
    return { ok: false, error: 'Missing required field: orders' }
  }
  if (!Array.isArray(data.orders)) {
    return { ok: false, error: 'Field "orders" must be an array.' }
  }
  if (data.orders.length === 0) {
    return { ok: false, error: 'Field "orders" must not be empty.' }
  }

  const duplicateIds: string[] = []
  const orders: Order[] = []
  const seenIds = new Set<string>()

  for (let i = 0; i < data.orders.length; i++) {
    const orderRaw = data.orders[i]
    if (typeof orderRaw !== 'object' || orderRaw === null || Array.isArray(orderRaw)) {
      return { ok: false, error: `Order at index ${i} must be an object.` }
    }
    const o = orderRaw as Record<string, unknown>

    if (typeof o.id !== 'string' || o.id.trim() === '') {
      return { ok: false, error: `Order at index ${i}: id is empty or missing.` }
    }
    if (seenIds.has(o.id)) {
      return { ok: false, error: `Duplicate order id "${o.id}" within the imported file.` }
    }
    seenIds.add(o.id)
    if (existingOrderIds.has(o.id)) {
      duplicateIds.push(o.id)
    }

    if (typeof o.client !== 'string' || o.client.trim() === '') {
      return { ok: false, error: `Order "${o.id}" missing required field: client` }
    }
    if (typeof o.priority !== 'number') {
      return { ok: false, error: `Order "${o.id}" missing required field: priority` }
    }
    if (typeof o.comments !== 'string') {
      return { ok: false, error: `Order "${o.id}" missing required field: comments` }
    }
    if (!VALID_PICKING_TYPES.includes(o.pickingType as PickingType)) {
      return {
        ok: false,
        error: `Order "${o.id}" has invalid pickingType "${o.pickingType}". Must be "byReference" or "byLocation".`,
      }
    }
    if (!Array.isArray(o.lines) || o.lines.length === 0) {
      return { ok: false, error: `Order "${o.id}" must have at least one line.` }
    }

    const lines: OrderLine[] = []
    for (let j = 0; j < o.lines.length; j++) {
      const lineRaw = o.lines[j]
      if (typeof lineRaw !== 'object' || lineRaw === null || Array.isArray(lineRaw)) {
        return { ok: false, error: `Order "${o.id}" line ${j}: must be an object.` }
      }
      const l = lineRaw as Record<string, unknown>

      if (typeof l.referenceId !== 'string' || l.referenceId.trim() === '') {
        return { ok: false, error: `Order "${o.id}" line ${j}: missing referenceId.` }
      }
      if (!(l.referenceId in references)) {
        return {
          ok: false,
          error: `Reference "${l.referenceId}" not found in references section.`,
        }
      }
      if (typeof l.quantity !== 'number' || l.quantity <= 0) {
        return { ok: false, error: `Order "${o.id}" line ${j}: quantity must be a positive number.` }
      }
      if (typeof l.locationCode !== 'string' || l.locationCode.trim() === '') {
        return { ok: false, error: `Order "${o.id}" line ${j}: missing locationCode.` }
      }

      lines.push({
        referenceId: l.referenceId,
        quantity: l.quantity,
        quantityPicked: typeof l.quantityPicked === 'number' ? l.quantityPicked : 0,
        locationCode: l.locationCode,
      })
    }

    orders.push({
      id: o.id,
      client: o.client,
      priority: o.priority,
      comments: o.comments,
      pickingType: o.pickingType as PickingType,
      lines,
      receptionDate: new Date().toISOString(),
      state: 'Pending',
      reservedByOperatorId: null,
    })
  }

  if (duplicateIds.length > 0) {
    return {
      ok: false,
      error: `The following order IDs already exist in the system: ${duplicateIds.join(', ')}`,
    }
  }

  return { ok: true, payload: { orders, references } }
}
