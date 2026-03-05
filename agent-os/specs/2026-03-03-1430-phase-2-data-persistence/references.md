# References for Phase 2: Data Persistence

## Similar Implementations

### orderStore

- **Location:** `client/src/sections/order-list/orderStore.ts`
- **Relevance:** Full list of order operations to mirror in API
- **Key patterns:** getOrders, getOrderById, takeOrder, releaseOrder, serveOrder, cancelOrder, resendToPending, updateLineQuantityPicked, importOrders, getOrderIds, getOrderListRows, hasMoreOrders

### referencesStore

- **Location:** `client/src/stores/referencesStore.ts`
- **Relevance:** Reference shape and merge behavior
- **Key patterns:** getReferences, getReferenceById, mergeReferences (Object.assign overwrite)

### getDashboardStats

- **Location:** `client/src/sections/dashboard/getDashboardStats.ts`
- **Relevance:** Stats computation logic to move to backend
- **Key patterns:** ordersPending, ordersCompletedToday (servedAt + isTodayLocal), ordersCancelledToday (cancelledAt), ordersReceivedToday (receptionDate)

### validateImportJson

- **Location:** `client/src/sections/order-import/validateImportJson.ts`
- **Relevance:** Import payload shape; references + orders structure
- **Key patterns:** Payload has `orders` array and `references` Record; rejects duplicate order IDs vs existingOrderIds

### types.ts

- **Location:** `client/src/sections/order-list/types.ts`
- **Relevance:** Order, OrderLine, Reference, OrderState, PickingType interfaces
