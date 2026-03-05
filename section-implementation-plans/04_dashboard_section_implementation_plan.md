---
name: Dashboard Section Implementation
overview: Integrate the Dashboard section into Simple Picker by (1) adapting the product-plan Dashboard component to use plain divs instead of Card, (2) computing stats from orderStore with sample-data fallback, and (3) wiring navigation and routing.
todos: []
isProject: false
---

# Dashboard Section Implementation

## Current State

- [App.tsx](c:\Users\ricar\Documents\Projects\simple-picker\client\src\App.tsx) has an inline Dashboard with only navigation cards (no stats)
- [orderStore.ts](c:\Users\ricar\Documents\Projects\simple-picker\client\src\sections\order-list\orderStore.ts) manages orders in localStorage; no `getDashboardStats`; Order model lacks `servedAt` / `cancelledAt`
- Product-plan [Dashboard.tsx](c:\Users\ricar\Documents\Projects\simple-picker\product-plan\sections\dashboard\components\Dashboard.tsx) has full UI (nav cards + 2x2 stats) but uses shadcn `Card` — app has no Card component; we will use plain divs per your choice
- Sample data: `sample-data.json` provides default stats (12, 47, 3, 28)

---

## Implementation Plan

### 1. Extend Order model and orderStore for stats

**Order model** — add optional timestamps to [order-list/types.ts](c:\Users\ricar\Documents\Projects\simple-picker\client\src\sections\order-list\types.ts):

```ts
// Add to Order interface:
servedAt?: string    // ISO date string, set when state becomes Served
cancelledAt?: string // ISO date string, set when state becomes Cancelled
```

**orderStore** — update `serveOrder` and `cancelOrder` to set these timestamps; add:

```ts
export function getDashboardStats(): DashboardStats
```

**Stats logic (local timezone “today”):**

- `ordersPending`: count of `state === 'Pending'`
- `ordersCompletedToday`: count of `state === 'Served'` with `servedAt` in local today
- `ordersCancelledToday`: count of `state === 'Cancelled'` with `cancelledAt` in local today
- `ordersReceivedToday`: count where `receptionDate` falls in local today

Fallback: if orders array is empty or any computed “today” value would be misleading (e.g. no `servedAt` on old Served orders), use values from `sample-data.json`.

---

### 2. Create Dashboard section structure

**New files:**


| File                                                     | Purpose                                                           |
| -------------------------------------------------------- | ----------------------------------------------------------------- |
| `client/src/sections/dashboard/types.ts`                 | `DashboardStats`, `NavCard`, `DashboardProps` (from product-plan) |
| `client/src/sections/dashboard/components/Dashboard.tsx` | Main UI: heading, nav cards, stats 2x2 grid                       |
| `client/src/sections/dashboard/DashboardPage.tsx`        | Page wrapper: load stats, navigation cards, wire `onNavigate`     |
| `client/src/sections/dashboard/index.ts`                 | Exports                                                           |


**Dashboard component (adapted from product-plan):**

- Replace `Card` / `CardContent` with plain divs using existing styling (`rounded-lg`, `border`, `border-stone-200`, `dark:border-stone-700`, etc.)
- Reuse current nav-card styling (cursor, hover, amber accents)
- **Navigation cards layout:** Arrange Order List and Order Import cards side by side on a single row (use `grid grid-cols-2` so they never stack vertically)
- Keep 2x2 stats grid with teal for “Completed today”
- Props: `stats`, `navigationCards`, `onNavigate`

---

### 3. Wire stats and orderStore

- Create a `getDashboardStats()` helper (or extend orderStore) that:
  - Uses `getOrders()` from orderStore
  - Computes the four stats using local-timezone “today”
  - Falls back to sample-data when appropriate (e.g. empty orders, legacy data without `servedAt`/`cancelledAt`)
- Add `DashboardStats` type and import in orderStore if the helper lives there, or keep a separate stats module that imports from orderStore

---

### 4. Integrate into App.tsx

- Remove the inline `Dashboard` component
- Import `DashboardPage` from `./sections/dashboard`
- Keep route `/` pointing to `DashboardPage`
- Pass `onNavigate` via `DashboardPage` (it uses `useNavigate` internally or receives it from App)

---

### 5. Navigation cards

Use the same cards as product-plan:

```ts
const NAVIGATION_CARDS = [
  { title: "Order List", description: "Browse and manage orders", href: "/order-list" },
  { title: "Order Import", description: "Load orders from JSON", href: "/order-import" },
]
```

`DashboardPage` passes these and `stats` to `Dashboard`, and handles `onNavigate` with `navigate(href)`.

---

## Data Flow

```mermaid
flowchart LR
  subgraph App [App.tsx]
    Routes
  end
  subgraph Dashboard [Dashboard Section]
    DashboardPage
    Dashboard[Dashboard UI]
  end
  subgraph Data [Data Layer]
    orderStore
    sampleData[sample-data fallback]
  end
  Routes --> DashboardPage
  DashboardPage --> orderStore
  DashboardPage --> sampleData
  orderStore --> getDashboardStats
  getDashboardStats -.->|fallback| sampleData
  DashboardPage -->|stats, cards, onNavigate| Dashboard
  Dashboard -->|navigate| Routes
```



---

## Files to Create/Modify

**Create:**

- `client/src/sections/dashboard/types.ts`
- `client/src/sections/dashboard/components/Dashboard.tsx`
- `client/src/sections/dashboard/DashboardPage.tsx`
- `client/src/sections/dashboard/index.ts`

**Modify:**

- `client/src/sections/order-list/types.ts` — add `servedAt?`, `cancelledAt?` to Order
- `client/src/sections/order-list/orderStore.ts` — set timestamps in `serveOrder`/`cancelOrder`, add `getDashboardStats`
- `client/src/App.tsx` — replace inline Dashboard with `DashboardPage`

---

## Done Criteria

- Dashboard renders with nav cards (Order List, Order Import) side by side in a single row, plus stats 2x2 grid
- Nav cards navigate to `/order-list` and `/order-import`
- Stats come from orderStore when possible, sample-data as fallback
- “Today” uses local timezone
- “Completed today” stat uses teal styling

