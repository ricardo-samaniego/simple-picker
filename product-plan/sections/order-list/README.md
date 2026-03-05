# Order List

## Overview

The Order List section lets operators browse and manage orders across four states: Pending, In Progress, Served, and Cancelled. Operators can take pending orders (reserving them), continue or release in-progress orders, cancel non-served orders, and resend cancelled orders back to Pending. Lists are tabbed by status, sorted by priority and reception date, with infinite scroll pagination.

## User Flows

- Browse orders by tab (Pending, In Progress, Served, Cancelled)
- Take a pending order to reserve it and start picking (navigates to Picking View)
- Continue picking an in-progress order reserved by the current operator (navigates to Picking View)
- Release an in-progress order reserved by the current operator (frees the order for others)
- Cancel any order that is not Served or Cancelled
- When cancelling an in-progress order: confirm via pop-up instructing operator to return picked goods to original location; order progress is reset
- Resend a Cancelled order to Pending
- View blocked orders (in progress, reserved by another operator) — no actions available

## Design Decisions

- Four tabs with amber active styling; stone backgrounds
- Order cards with priority badges (High/Medium/Low); Blocked badge for in-progress orders reserved by another operator
- Primary action (Take, Continue picking) uses amber; secondary (Release, Resend to Pending) uses teal outline
- Cancel confirmation dialog for in-progress orders with destructive styling

## Data Shapes

**Entities:** Order, OrderLine, Reference, OrderListRow (with linesServed, linesTotal)

**From global entities:** Order, OrderLine, Reference

## Components Provided

- `OrderList` — Main container with tabs, order list, cancel confirmation dialog
- `OrderListRow` — Per-order row with metadata and action buttons

## Callback Props

| Callback          | Triggered When                                            |
|-------------------|-----------------------------------------------------------|
| `onTabChange`     | User selects a tab                                        |
| `onLoadMore`      | User scrolls to bottom (infinite scroll)                   |
| `onTakeOrder`     | User clicks Take on a pending order                        |
| `onContinuePicking` | User clicks Continue picking on own in-progress order   |
| `onReleaseOrder`  | User clicks Release order                                  |
| `onCancelOrder`   | User confirms cancel (or clicks Cancel for non-in-progress)|
| `onResendToPending` | User clicks Resend to Pending on cancelled order         |
