---
name: Order List Section Implementation
overview: Implement the Order List section by copying UI components and section components from product-plan, wiring up localStorage-backed order state, adding routes, and integrating with the existing Shell. Take/Continue picking will navigate to a placeholder Picking View route.
todos: []
isProject: false
---

# Order List Section Implementation

## Summary

Integrate the Order List section into Simple Picker: copy components from product-plan, add required UI primitives (tabs, dialog, button, badge), implement localStorage-backed order state with mutations, and add routes. Use hardcoded `currentOperatorId = "operator"` for the Operator user.

## Architecture

```mermaid
flowchart TB
    subgraph Routes
        Dash[Dashboard /]
        OrderList["Order List /order-list"]
        PickingPlaceholder["Picking Placeholder /picking/:orderId"]
    end
    
    subgraph OrderListPage
        OrderListComponent[OrderList Component]
        OrderState[Order State + localStorage]
        Callbacks[Take, Release, Cancel, Resend, LoadMore]
    end
    
    Dash -->|"Order List card"| OrderList
    OrderList --> OrderListComponent
    OrderListComponent --> Callbacks
    Callbacks --> OrderState
    OrderState -->|"persist"| LocalStorage[localStorage]
    Callbacks -->|"Take / Continue"| PickingPlaceholder
```



## Prerequisites

**Dependencies to add** (product-plan UI components require):

- `@radix-ui/react-tabs`
- `@radix-ui/react-dialog`
- `@radix-ui/react-slot`
- `class-variance-authority`

## Implementation Steps

### 1. Add UI Primitives to Client

Copy from `product-plan/components/ui/` to `client/src/components/ui/`, fixing import paths to use `../../lib/utils`:

- [button.tsx](c:\Users\ricar\Documents\Projects\simple-picker\product-plan\components\ui\button.tsx)
- [badge.tsx](c:\Users\ricar\Documents\Projects\simple-picker\product-plan\components\ui\badge.tsx)
- [tabs.tsx](c:\Users\ricar\Documents\Projects\simple-picker\product-plan\components\ui\tabs.tsx)
- [dialog.tsx](c:\Users\ricar\Documents\Projects\simple-picker\product-plan\components\ui\dialog.tsx)

### 2. Create Order List Section in Client

**Location:** `client/src/sections/order-list/`

- **types.ts** — Copy from [product-plan/sections/order-list/types.ts](c:\Users\ricar\Documents\Projects\simple-picker\product-plan\sections\order-list\types.ts)
- **OrderList.tsx** — Copy from product-plan, change imports from `../../../components/ui/` and `../../../lib/utils` to `../../components/ui/` and `../../lib/utils`
- **OrderListRow.tsx** — Same import path adjustments
- **index.ts** — Export OrderList, OrderListRow

### 3. Data Layer (localStorage)

Create `client/src/sections/order-list/orderStore.ts`:

- Load orders from `localStorage` key `simple-picker-orders`, or initialize from [sample-data.json](c:\Users\ricar\Documents\Projects\simple-picker\product-plan\sections\order-list\sample-data.json)
- Implement mutations: `takeOrder`, `releaseOrder`, `cancelOrder`, `resendToPending`
- Compute `OrderListRow[]` from `Order[]` (linesServed = count of lines where quantityPicked >= quantity; linesTotal = lines.length)
- Filter by tab (Pending, InProgress, Served, Cancelled)
- Support pagination: use a simple page size (e.g. 20) and `hasMore` based on total count
- `currentOperatorId` = `"operator"` (hardcoded)

### 4. Order List Page Component

Create `client/src/sections/order-list/OrderListPage.tsx`:

- State: `activeTab`, `orders` (from store), `isLoading`, `hasMore`, `page`
- Load orders on mount and when tab changes; persist mutations via store
- Wire callbacks:
  - `onTakeOrder` / `onContinuePicking` → mutate + `navigate(`/picking/${orderId}`)`
  - `onReleaseOrder` / `onCancelOrder` / `onResendToPending` → mutate
  - `onLoadMore` → append next page
  - `onTabChange` → set activeTab, reset page

### 5. Routes and Navigation

**App.tsx changes:**

- Add route `/order-list` → `OrderListPage`
- Add route `/picking/:orderId` → `PickingPlaceholder` (stub: "Picking View — Coming in Milestone 3")
- Replace `DashboardPlaceholder` with a minimal Dashboard that includes the Order List nav card linking to `/order-list` (per [dashboard sample-data](c:\Users\ricar\Documents\Projects\simple-picker\product-plan\sections\dashboard\sample-data.json): `href: "/order-list"`)

### 6. Empty and Loading States

- Empty: OrderList already shows "No orders in this tab" when `orders.length === 0`
- Loading: Pass `isLoading` during initial fetch; show "Loading…" in the infinite-scroll sentinel when applicable

## Key Files


| Purpose                       | Path                                               |
| ----------------------------- | -------------------------------------------------- |
| Order list section            | `client/src/sections/order-list/`                  |
| Order store (localStorage)    | `client/src/sections/order-list/orderStore.ts`     |
| Order list page               | `client/src/sections/order-list/OrderListPage.tsx` |
| Routes                        | `client/src/App.tsx`                               |
| Dashboard (nav to Order List) | `client/src/App.tsx` (minimal card or link)        |


## Done Criteria (from instructions)

- OrderList renders with tabs and order rows
- Tab switching filters orders by state
- Take, Continue picking, Release, Cancel, Resend to Pending actions work
- Cancel confirmation dialog shown for in-progress orders
- Empty state shown when no orders in tab
- Infinite scroll loads more when applicable
- Take / Continue picking navigate to `/picking/:orderId` placeholder
- Orders persisted in localStorage

