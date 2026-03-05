---
name: Picking View Implementation
overview: Implement the Picking View section by creating a references store, extending the order store with picking operations, copying and integrating the provided PickingView/PickingLineCard components with corrected imports, and wiring up the page with barcode validation, dialogs, and navigation.
todos: []
isProject: false
---

# Picking View Implementation Plan

## Context

- **Existing:** Shell, Order List, `/picking/:orderId` route (placeholder), order store with `takeOrder`, `releaseOrder`, `cancelOrder`, `resendToPending`
- **Provided assets:** [PickingView.tsx](simple-picker/product-plan/sections/picking-view/components/PickingView.tsx), [PickingLineCard.tsx](simple-picker/product-plan/sections/picking-view/components/PickingLineCard.tsx), [types.ts](simple-picker/product-plan/sections/picking-view/types.ts), [sample-data.json](simple-picker/product-plan/sections/picking-view/sample-data.json)
- **Decisions:** References store with sample data; validate reference ID or EAN (byReference) / locationCode (byLocation); each scan increments `quantityPicked` by 1

---

## 1. References Store

Create `client/src/stores/referencesStore.ts`:

- Export `getReferences(): Record<string, Reference>` and `getReferenceById(id: string): Reference | undefined`
- Use `Reference` type: `{ id, description, imageUrl?, ean? }`
- Populate with sample data for all referenceIds used in [orderStore.ts](simple-picker/client/src/sections/order-list/orderStore.ts): REF-3301, REF-4420, REF-8842, REF-9201, REF-5512, REF-7710, REF-9923, REF-1105, REF-2201
- Use product-plan sample-data.json as base; add missing refs with placeholder descriptions/images; add optional EAN where available for barcode validation

---

## 2. Order Store Extensions

Add to [orderStore.ts](simple-picker/client/src/sections/order-list/orderStore.ts):


| Function                                                             | Purpose                                                                            |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `getOrderById(orderId: string): Order | undefined`                   | Fetch order for Picking View                                                       |
| `updateLineQuantityPicked(orderId: string, lineIndex: number): void` | Increment `quantityPicked` by 1 for the given line; call `saveOrders` and `notify` |
| `serveOrder(orderId: string): void`                                  | Set `state = 'Served'`, `reservedByOperatorId = null`, then save and notify        |
| `hasAnyPickingDone(orderId: string): boolean`                        | Return true if any line has `quantityPicked > 0`                                   |


On Back: if `!hasAnyPickingDone(orderId)` call `releaseOrder(orderId)`; then navigate to `/order-list`. If any picking done, just navigate (order stays InProgress).

---

## 3. Barcode Validation Logic

Implement in `PickingPage` (or a small `validateScan` helper):

- **byReference:** Scanned value (trimmed) matches `line.referenceId` OR `references[line.referenceId]?.ean` (if EAN present)
- **byLocation:** Scanned value (trimmed) equals `line.locationCode` (case-sensitive)

On valid scan: call `updateLineQuantityPicked(orderId, currentLineIndex)`, then advance `currentLineIndex` to the next incomplete line. If no next incomplete line, set `showOrderComplete = true`. On invalid scan: set `showScanError = true`.

---

## 4. Picking Page and Component Integration

**Create** `client/src/sections/picking-view/PickingPage.tsx`:

- Use `useParams<{ orderId: string }>()` and `useNavigate()`
- Load order via `getOrderById(orderId)`; if not found, redirect to `/order-list`
- Load references via `getReferences()` from references store
- Subscribe to order store for reactivity when `updateLineQuantityPicked` or `serveOrder` runs (or re-read on callback)
- State: `currentLineIndex` (initialize to first incomplete line index), `showScanError`, `showOrderComplete`
- Compute `currentLineIndex` on init: first `i` where `line.quantityPicked < line.quantity`; if all complete, stay at last index (edge case)
- Callbacks: `onScan`, `onDismissScanError`, `onOrderComplete`, `onBack` as specified
- Pass `order` (full Order from store — PickingView uses subset), `references`, `currentLineIndex`, `showScanError`, `showOrderComplete`, and all callbacks

**Copy** components from product-plan to `client/src/sections/picking-view/components/`:

- `PickingView.tsx`, `PickingLineCard.tsx`, `index.ts`
- Update imports: `../../../lib/utils` → `@/lib/utils` (or `../../lib/utils`); `../../../components/ui/button` → `@/components/ui/button`; same for `dialog`
- Copy [types.ts](simple-picker/product-plan/sections/picking-view/types.ts) to `client/src/sections/picking-view/types.ts` — ensure `Reference` includes `ean?` for validation; `Order`/`OrderLine` are compatible with order-list types

---

## 5. Route Update

In [App.tsx](simple-picker/client/src/App.tsx):

- Replace `PickingPlaceholder` with `PickingPage` for the route `/picking/:orderId`
- Remove the `PickingPlaceholder` component

---

## Data Flow (Mermaid)

```mermaid
flowchart TB
    subgraph PickingPage [PickingPage]
        orderId[orderId from route]
        order[getOrderById]
        refs[getReferences]
        state[currentLineIndex, showScanError, showOrderComplete]
        validate[validateScan]
    end
    
    subgraph OrderStore [orderStore]
        getOrder[getOrderById]
        updateLine[updateLineQuantityPicked]
        serve[serveOrder]
        release[releaseOrder]
        hasPicks[hasAnyPickingDone]
    end
    
    subgraph RefsStore [referencesStore]
        getRefs[getReferences]
    end
    
    orderId --> getOrder
    getOrder --> order
    getRefs --> refs
    
    onScan["onScan(value)"] --> validate
    validate -->|valid| updateLine
    updateLine --> state
    validate -->|invalid| state
    state -->|last line done| showOrderComplete[showOrderComplete=true]
    onOrderComplete["onOrderComplete"] --> serve
    serve --> navigate1[navigate to /order-list]
    
    onBack["onBack"] --> hasPicks
    hasPicks -->|no picks| release
    hasPicks -->|has picks| navigate2[navigate to /order-list]
    release --> navigate2
```



---

## 6. Files to Create/Modify


| Action | Path                                                                                                                       |
| ------ | -------------------------------------------------------------------------------------------------------------------------- |
| Create | `client/src/stores/referencesStore.ts`                                                                                     |
| Modify | `client/src/sections/order-list/orderStore.ts` (add getOrderById, updateLineQuantityPicked, serveOrder, hasAnyPickingDone) |
| Create | `client/src/sections/picking-view/types.ts`                                                                                |
| Create | `client/src/sections/picking-view/components/PickingView.tsx` (copy + fix imports)                                         |
| Create | `client/src/sections/picking-view/components/PickingLineCard.tsx` (copy + fix imports)                                     |
| Create | `client/src/sections/picking-view/components/index.ts`                                                                     |
| Create | `client/src/sections/picking-view/PickingPage.tsx`                                                                         |
| Modify | `client/src/App.tsx` (replace PickingPlaceholder with PickingPage)                                                         |


---

## Done Criteria (from 03-picking-view.md)

- PickingView renders with order header and line cards
- Line status styling: completed (teal), current (amber), pending
- Barcode input captures scan (Enter) and calls onScan
- Invalid scan dialog shows and dismisses on Acknowledge
- Order complete dialog shows when last line done
- Back button returns to order list

