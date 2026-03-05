# Picking View

## Overview

The Picking View is the active picking flow where operators scan barcodes to confirm each order line. It displays all lines in a scrollable list with color-coded status (completed, current, pending). Each line card shows product image, reference, location, quantity served, and quantity ordered. Scanning validates against the current line; correct scans advance automatically; incorrect scans trigger a warning pop-up. A back button returns to the order list.

## User Flows

- View order metadata (client, priority, comments, order ID) at top
- Scroll through line cards; current line is highlighted, others show completed/pending
- Scan barcode (product or location per order type) — assumed to target current line
- On correct scan: beep (optional), confirm line, advance to next; no workflow interruption
- On incorrect scan: warning pop-up, must acknowledge before continuing
- When last pending line is completed: confirmation pop-up, then auto-navigate back to order list
- Back button: leave picking view, return to order list; order unblocks (In Progress if any picking done, Pending if none)

## Design Decisions

- Order header: font-mono for order ID, amber for primary actions
- Line status: completed = teal tint, current = amber highlight with ring, pending = neutral
- Hidden input for barcode scanner (keyboard wedge); focus for scan
- Invalid scan dialog: red icon; Order complete dialog: teal icon

## Data Shapes

**Entities:** Order, OrderLine, Reference (subset: id, description, imageUrl)

**From global entities:** Order (without receptionDate, state, reservedByOperatorId), OrderLine, Reference

## Components Provided

- `PickingView` — Main container with header, line cards, hidden barcode input, dialogs
- `PickingLineCard` — Per-line card with image, description, location, quantity served/ordered

## Callback Props

| Callback             | Triggered When                                  |
|----------------------|-------------------------------------------------|
| `onScan`             | Barcode scanned (value entered + Enter)         |
| `onDismissScanError` | User acknowledges Invalid scan dialog           |
| `onOrderComplete`    | User confirms Order complete (last line done)   |
| `onBack`             | User clicks Back                                |
