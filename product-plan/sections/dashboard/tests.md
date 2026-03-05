# Test Specs: Dashboard

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Dashboard is the home view with navigation cards (Order List, Order Import) and warehouse stats (orders pending, completed today, cancelled today, received today). Stats are display-only.

---

## User Flow Tests

### Flow 1: Navigate to Order List

**Scenario:** User taps Order List card.

**Setup:**
- navigationCards includes { title: "Order List", description: "Browse and manage orders", href: "/order-list" }

**Steps:**
1. User sees Order List card
2. User clicks/taps Order List card

**Expected Results:**
- [ ] onNavigate called with "/order-list"
- [ ] (Integration) Navigate to Order List section

---

### Flow 2: Navigate to Order Import

**Scenario:** User taps Order Import card.

**Setup:**
- navigationCards includes { title: "Order Import", description: "Load orders from JSON", href: "/order-import" }

**Steps:**
1. User sees Order Import card
2. User clicks/taps Order Import card

**Expected Results:**
- [ ] onNavigate called with "/order-import"
- [ ] (Integration) Navigate to Order Import section

---

## Component Interaction Tests

### Dashboard

**Renders correctly:**
- [ ] Heading "Dashboard" displayed
- [ ] Subheading "Warehouse progress and quick access"
- [ ] Order List card with title and description
- [ ] Order Import card with title and description
- [ ] Stats section "Warehouse progress" label
- [ ] Stats: orders pending, completed today, cancelled today, received today (2×2 grid)
- [ ] Completed today value uses teal styling

**Stats are read-only:**
- [ ] Stats values are displayed; no click handlers on stat cells

---

## Sample Test Data

```typescript
const mockStats = {
  ordersPending: 12,
  ordersCompletedToday: 47,
  ordersCancelledToday: 3,
  ordersReceivedToday: 28,
};

const mockNavigationCards = [
  { title: "Order List", description: "Browse and manage orders", href: "/order-list" },
  { title: "Order Import", description: "Load orders from JSON", href: "/order-import" },
];
```
