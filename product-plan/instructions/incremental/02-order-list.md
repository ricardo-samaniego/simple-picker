# Milestone 2: Order List

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Design system tokens (colors, typography)
- Sample data showing the shape of data components expect
- Test specs focused on user-facing behavior

**Your job:**
- Integrate these components into your application
- Wire up callback props to your routing and business logic
- Replace sample data with real data from your backend
- Implement loading, error, and empty states

The components are props-based — they accept data and fire callbacks. How you architect the backend, data layer, and business logic is up to you.

---

## Goal

Implement the Order List feature — browse and manage orders across Pending, In Progress, Served, and Cancelled states.

## Overview

The Order List lets operators browse and manage orders across four states: Pending, In Progress, Served, and Cancelled. Operators can take pending orders (reserving them), continue or release in-progress orders, cancel non-served orders, and resend cancelled orders back to Pending. Lists are tabbed by status, sorted by priority and reception date, with infinite scroll pagination.

**Key Functionality:**
- Four tabs: Pending, In Progress, Served, Cancelled
- Order rows show: Order ID, client, reception date, lines served/total
- Take a pending order — reserve and navigate to Picking View
- Continue picking an in-progress order (own); Release order to free it
- Cancel non-served, non-cancelled orders (with confirmation for in-progress)
- Resend Cancelled orders to Pending
- Infinite scroll pagination

## Components Provided

Copy the section components from `product-plan/sections/order-list/components/`:

- `OrderList` — Main container with tabs and list
- `OrderListRow` — Per-order row with actions

## Props Reference

**Data props:** `orders` (OrderListRow[]), `activeTab` (OrderState), `currentOperatorId`, `hasMore`, `isLoading`

**Callback props:**

| Callback        | Triggered When                                      |
|----------------|-----------------------------------------------------|
| `onTabChange`  | User selects a tab                                  |
| `onLoadMore`   | User scrolls to bottom (load more)                  |
| `onTakeOrder`  | User clicks Take on a pending order                 |
| `onContinuePicking` | User clicks Continue picking on own in-progress |
| `onReleaseOrder`   | User clicks Release order                       |
| `onCancelOrder`    | User confirms cancel (or clicks Cancel)         |
| `onResendToPending`| User clicks Resend to Pending on cancelled order|

## Expected User Flows

### Flow 1: Take a Pending Order
1. User navigates to Order List, selects Pending tab
2. User sees list of pending orders with Take button
3. User clicks Take on an order
4. **Outcome:** Order reserved for current operator, navigates to Picking View

### Flow 2: Continue Picking
1. User selects In Progress tab
2. User sees own in-progress orders with Continue picking button
3. User clicks Continue picking
4. **Outcome:** Navigates to Picking View for that order

### Flow 3: Cancel In-Progress Order
1. User has an in-progress order, clicks Cancel
2. Confirmation dialog: return picked goods to original location
3. User clicks Cancel order
4. **Outcome:** Order moves to Cancelled, progress reset

### Flow 4: Resend Cancelled to Pending
1. User selects Cancelled tab
2. User clicks Resend to Pending on a cancelled order
3. **Outcome:** Order moves back to Pending

## Empty States

- **No orders in tab:** Shows "No orders in this tab" message
- **Blocked orders:** In-progress orders reserved by another operator show Blocked badge, no actions

## Testing

See `product-plan/sections/order-list/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/order-list/README.md` — Feature overview
- `product-plan/sections/order-list/tests.md` — UI behavior test specs
- `product-plan/sections/order-list/components/` — React components
- `product-plan/sections/order-list/types.ts` — TypeScript interfaces
- `product-plan/sections/order-list/sample-data.json` — Test data

## Done When

- [ ] OrderList renders with tabs and order rows
- [ ] Tab switching filters orders by state
- [ ] Take, Continue picking, Release, Cancel, Resend to Pending actions work
- [ ] Cancel confirmation dialog shown for in-progress orders
- [ ] Empty state shown when no orders in tab
- [ ] Infinite scroll loads more when applicable
