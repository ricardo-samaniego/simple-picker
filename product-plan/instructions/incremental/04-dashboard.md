# Milestone 4: Dashboard

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Sample data showing the shape of data components expect

**Your job:**
- Integrate these components into your application
- Wire up callback props to your routing
- Replace sample stats with real warehouse stats from your backend

The components are props-based — they accept data and fire callbacks.

---

## Goal

Implement the Dashboard — the home view with navigation cards and warehouse stats.

## Overview

The Dashboard is the home view for Simple Picker. It displays navigation cards (Order List, Order Import) at the top, and below them a compact stats card showing warehouse progress in a 2×2 matrix: orders pending, orders completed today, orders cancelled today, and orders received today. Stats are informational only (no click-through).

**Key Functionality:**
- Navigation cards: Order List, Order Import (tappable)
- Stats card: orders pending, completed today, cancelled today, received today (2×2 layout)
- Stats are display-only; no interaction

## Components Provided

Copy from `product-plan/sections/dashboard/components/`:

- `Dashboard` — Main container with navigation cards and stats card

## Props Reference

**Data props:** `stats` (ordersPending, ordersCompletedToday, ordersCancelledToday, ordersReceivedToday), `navigationCards` (title, description, href)

**Callback props:**

| Callback     | Triggered When                      |
|-------------|-------------------------------------|
| `onNavigate`| User taps a navigation card         |

## Expected User Flows

### Flow 1: Navigate to Order List
1. User on Dashboard
2. User taps Order List card
3. **Outcome:** Navigate to `/order-list`

### Flow 2: Navigate to Order Import
1. User on Dashboard
2. User taps Order Import card
3. **Outcome:** Navigate to `/order-import`

## Files to Reference

- `product-plan/sections/dashboard/README.md` — Feature overview
- `product-plan/sections/dashboard/components/` — React components
- `product-plan/sections/dashboard/types.ts` — TypeScript interfaces
- `product-plan/sections/dashboard/sample-data.json` — Test data

## Done When

- [ ] Dashboard renders with navigation cards and stats
- [ ] Navigation cards link to Order List and Order Import
- [ ] Stats display correctly (4 values in 2×2 matrix)
- [ ] Stats are read from backend or mock data
