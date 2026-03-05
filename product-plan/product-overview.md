# Simple Picker — Product Overview

## Summary

Simple Picker is a warehouse picking app that guides operators through order fulfillment on PDAs or smartphones. It drives productivity by leading operators to exact locations and enforces barcode validation to prevent picking errors. Orders are loaded via simple JSON, and the app tracks the full lifecycle from pending to served.

## Planned Sections

1. **Order List** — Browse and manage orders. View pending, in-progress, and served orders; take an order (reserving it); see which orders are blocked by other operators; retake unfinished orders or cancel orders.
2. **Picking View** — Active picking flow. Shows order metadata (client, priority, comments), guides the operator line by line with location codes, validates barcode scans (product or location per order type), tracks quantity picked per line, and allows closing the order or leaving it unfinished.
3. **Dashboard** — Warehouse progress overview. Displays orders pending, orders completed today, orders cancelled today, and orders received today.
4. **Order Import** — Load orders into the system. Accepts JSON format with order metadata, lines (reference, quantity, location), and order type (by reference or by location). Supports bulk import.

## Product Entities

- **Order** — A customer order to be picked. Has metadata (client, comments, priority, reception date), state (Pending, In Progress, Served, Cancelled), picking type, optional operator reservation, and order lines.
- **OrderLine** — A single line within an order. Specifies reference (product), quantity to pick, location code, and quantity already picked.
- **Reference** — A product or SKU. Has ID (internal or EAN), description, and optional image URL, comments, or variant data.
- **DashboardStats** — Aggregated warehouse order counts: pending, completed today, cancelled today, received today.
- **NavCard** — A navigation card linking to a section (title, description, target).

## Design System

**Colors:**
- Primary: amber
- Secondary: teal
- Neutral: stone

**Typography:**
- Heading: Inter
- Body: Inter
- Mono: JetBrains Mono

## Shell

Minimal header with MainNav (app title/logo, links to Dashboard) and UserMenu (Language, Password change, Logout). No sidebar or top nav bar. Main content area displays the current section.

## Implementation Sequence

Build this product in milestones:

1. **Shell** — Set up design tokens and application shell (MainNav, UserMenu)
2. **Order List** — Browse and manage orders by status (Pending, In Progress, Served, Cancelled)
3. **Picking View** — Active picking flow with barcode validation and line-by-line guidance
4. **Dashboard** — Navigation cards and warehouse stats (2×2 matrix)
5. **Order Import** — Load orders from JSON file (drag-drop or file picker)

Each milestone has a dedicated instruction document in `product-plan/instructions/incremental/`.
