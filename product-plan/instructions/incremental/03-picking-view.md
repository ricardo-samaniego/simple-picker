# Milestone 3: Picking View

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1–2 complete (Shell, Order List)

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Sample data showing the shape of data components expect
- Test specs focused on user-facing behavior

**Your job:**
- Integrate these components into your application
- Wire up callback props to your routing and business logic
- Replace sample data with real data from your backend
- Implement barcode scan handling and validation

The components are props-based — they accept data and fire callbacks. How you architect the backend and validation logic is up to you.

---

## Goal

Implement the Picking View — the active picking flow where operators scan barcodes to confirm each order line.

## Overview

The Picking View displays order metadata (client, priority, comments, order ID) at the top and a scrollable list of line cards. Each line card shows product image, reference, location, quantity served/ordered. Scanning validates against the current line; correct scans advance automatically; incorrect scans trigger a warning pop-up. A back button returns to the order list.

**Key Functionality:**
- Order metadata header: client, priority, comments, order ID
- Scrollable line cards with status: completed (teal), current (amber highlight), pending
- Hidden input for barcode reader (keyboard wedge); Enter submits scan
- Correct scan: beep (optional), advance to next line
- Incorrect scan: Invalid scan dialog, must Acknowledge
- Last line completed: Order complete dialog, then navigate to order list
- Back button returns to order list

## Components Provided

Copy from `product-plan/sections/picking-view/components/`:

- `PickingView` — Main container with header, line cards, dialogs
- `PickingLineCard` — Per-line card with image, reference, location, quantity

## Props Reference

**Data props:** `order`, `references`, `currentLineIndex`, `showScanError`, `showOrderComplete`

**Callback props:**

| Callback           | Triggered When                                   |
|--------------------|--------------------------------------------------|
| `onScan`           | Barcode scanned (value entered + Enter)          |
| `onDismissScanError` | User acknowledges Invalid scan dialog         |
| `onOrderComplete`  | User confirms Order complete (last line done)    |
| `onBack`           | User clicks Back                                 |

## Expected User Flows

### Flow 1: Scan Correct Barcode
1. User is on Picking View, current line highlighted
2. User scans product or location barcode (per order type)
3. Parent validates: correct → updates quantityPicked, advances currentLineIndex
4. **Outcome:** Line shows completed state, next line becomes current

### Flow 2: Scan Incorrect Barcode
1. User scans wrong barcode
2. Parent sets showScanError = true
3. Invalid scan dialog appears
4. User clicks Acknowledge
5. **Outcome:** Dialog closes, user can continue

### Flow 3: Complete Last Line
1. User scans correct barcode for last pending line
2. Parent detects last line done, sets showOrderComplete = true
3. Order complete dialog appears
4. User clicks OK
5. **Outcome:** Parent calls onOrderComplete, navigates to order list

### Flow 4: Back to Order List
1. User clicks Back
2. Parent calls onBack
3. **Outcome:** Navigate to order list; order unblocks (In Progress if any picking done, Pending if none)

## Testing

See `product-plan/sections/picking-view/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/picking-view/README.md` — Feature overview
- `product-plan/sections/picking-view/tests.md` — UI behavior test specs
- `product-plan/sections/picking-view/components/` — React components
- `product-plan/sections/picking-view/types.ts` — TypeScript interfaces
- `product-plan/sections/picking-view/sample-data.json` — Test data

## Done When

- [ ] PickingView renders with order header and line cards
- [ ] Line status styling: completed (teal), current (amber), pending
- [ ] Barcode input captures scan (Enter) and calls onScan
- [ ] Invalid scan dialog shows and dismisses on Acknowledge
- [ ] Order complete dialog shows when last line done
- [ ] Back button returns to order list
