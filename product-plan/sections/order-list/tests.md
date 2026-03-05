# Test Specs: Order List

These test specs are **framework-agnostic**. Adapt them to your testing setup (Jest, Vitest, Playwright, Cypress, React Testing Library, etc.).

## Overview

The Order List displays orders in four tabs (Pending, In Progress, Served, Cancelled). Operators can Take, Continue picking, Release, Cancel, and Resend to Pending. Blocked orders (in progress by another operator) show no actions.

---

## User Flow Tests

### Flow 1: Take a Pending Order

**Scenario:** Operator takes a pending order to start picking.

#### Success Path

**Setup:**
- At least one pending order exists
- currentOperatorId is set (e.g. "op-alex")

**Steps:**
1. User navigates to Order List
2. User sees Pending tab active (default)
3. User sees list of pending orders with "Take" button
4. User clicks "Take" on an order

**Expected Results:**
- [ ] onTakeOrder is called with the order ID
- [ ] (Integration) User is navigated to Picking View

#### Empty State

**Setup:** Pending tab has no orders (empty array)

**Expected Results:**
- [ ] Shows "No orders in this tab" message
- [ ] No Take buttons visible

---

### Flow 2: Continue Picking

**Scenario:** Operator continues picking an order they reserved.

#### Success Path

**Setup:**
- At least one in-progress order with reservedByOperatorId === currentOperatorId

**Steps:**
1. User selects "In Progress" tab
2. User sees own order with "Continue picking" button
3. User clicks "Continue picking"

**Expected Results:**
- [ ] onContinuePicking is called with the order ID
- [ ] (Integration) User is navigated to Picking View

---

### Flow 3: Release Order

**Scenario:** Operator releases an in-progress order they reserved.

**Setup:**
- In-progress order reserved by current operator

**Steps:**
1. User selects In Progress tab
2. User clicks "Release order" button

**Expected Results:**
- [ ] onReleaseOrder is called with the order ID

---

### Flow 4: Cancel In-Progress Order

**Scenario:** Operator cancels an order in progress; confirmation required.

**Setup:**
- In-progress order (own or not)

**Steps:**
1. User clicks "Cancel" on an in-progress order
2. Confirmation dialog appears: "Cancel order in progress"
3. Dialog instructs: return picked goods to original location
4. User clicks "Cancel order" (destructive)

**Expected Results:**
- [ ] Dialog shows title "Cancel order in progress"
- [ ] onCancelOrder is called with the order ID
- [ ] Dialog closes

**Failure Path: Keep order**

**Steps:**
1. User clicks "Cancel" on in-progress order
2. User clicks "Keep order"

**Expected Results:**
- [ ] Dialog closes
- [ ] onCancelOrder is NOT called

---

### Flow 5: Resend Cancelled to Pending

**Scenario:** Operator resends a cancelled order back to Pending.

**Setup:**
- At least one cancelled order

**Steps:**
1. User selects Cancelled tab
2. User sees "Resend to Pending" button
3. User clicks "Resend to Pending"

**Expected Results:**
- [ ] onResendToPending is called with the order ID

---

## Blocked Orders

**Scenario:** In-progress order reserved by another operator.

**Setup:**
- Order with state "InProgress", reservedByOperatorId !== currentOperatorId

**Expected Results:**
- [ ] Order shows "Blocked" badge
- [ ] Take, Continue picking, Release, Resend to Pending, Cancel are NOT shown (no actions)

---

## Component Interaction Tests

### OrderListRow

**Renders correctly:**
- [ ] Displays order ID (font-mono)
- [ ] Displays client name
- [ ] Displays reception date (formatted)
- [ ] Displays "linesServed/linesTotal lines"
- [ ] Priority 1 shows "High" badge with amber styling

**User interactions:**
- [ ] Clicking Take calls onTakeOrder with order.id
- [ ] Clicking Continue picking calls onContinuePicking with order.id
- [ ] Clicking Release order calls onReleaseOrder with order.id
- [ ] Clicking Resend to Pending calls onResendToPending with order.id
- [ ] Clicking Cancel (non-in-progress) calls onCancelOrder immediately

---

## Sample Test Data

Use data from `sample-data.json` or:

```typescript
const mockOrderListRow = {
  id: "ORD-2025-0847",
  client: "Mercado Fresco",
  receptionDate: "2025-02-25T08:12:00Z",
  priority: 1,
  state: "Pending",
  reservedByOperatorId: null,
  linesServed: 0,
  linesTotal: 2,
  lines: [
    { referenceId: "REF-8842", quantity: 4, quantityPicked: 0, locationCode: "A-03-12" },
    { referenceId: "REF-9201", quantity: 2, quantityPicked: 0, locationCode: "B-01-08" },
  ],
  // ... other Order fields
};

const mockEmptyOrders: OrderListRow[] = [];
```
