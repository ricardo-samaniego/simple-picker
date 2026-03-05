# Simple Picker — Complete Implementation Instructions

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

## Testing

Each section includes a `tests.md` file with UI behavior test specs. These are **framework-agnostic** — adapt them to your testing setup.

**For each section:**
1. Read `product-plan/sections/[section-id]/tests.md`
2. Write tests for key user flows (success and failure paths)
3. Implement the feature to make tests pass
4. Refactor while keeping tests green

---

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

**Colors:** amber (primary), teal (secondary), stone (neutral)

**Typography:** Inter (heading, body), JetBrains Mono (code)

## Shell

Minimal header with MainNav (app title/logo, links to Dashboard) and UserMenu (Language, Password change, Logout).

## Implementation Sequence

1. **Shell** — Design tokens (tokens.css, tailwind-colors.md, fonts.md); shell components (AppShell, MainNav, UserMenu)
2. **Order List** — OrderList, OrderListRow; tabs; Take, Continue picking, Release, Cancel, Resend to Pending
3. **Picking View** — PickingView, PickingLineCard; barcode scan input; Invalid scan, Order complete dialogs
4. **Dashboard** — Dashboard; navigation cards; stats 2×2 matrix
5. **Order Import** — OrderImport; drop zone; Import button; success/error messages

Each milestone has a dedicated instruction document in `product-plan/instructions/incremental/`.

---

# Milestone 1: Shell

See `instructions/incremental/01-shell.md` for full details.

- Design tokens: amber, teal, stone; Inter, JetBrains Mono
- Shell: AppShell, MainNav, UserMenu (Language EN/ES/PT, Password change, Logout)

---

# Milestone 2: Order List

See `instructions/incremental/02-order-list.md` for full details.

- OrderList, OrderListRow; tabs Pending, In Progress, Served, Cancelled
- Actions: Take, Continue picking, Release order, Cancel, Resend to Pending

---

# Milestone 3: Picking View

See `instructions/incremental/03-picking-view.md` for full details.

- PickingView, PickingLineCard; line status (completed, current, pending)
- Barcode scan input; Invalid scan dialog; Order complete dialog; Back button

---

# Milestone 4: Dashboard

See `instructions/incremental/04-dashboard.md` for full details.

- Dashboard; navigation cards (Order List, Order Import)
- Stats: orders pending, completed today, cancelled today, received today

---

# Milestone 5: Order Import

See `instructions/incremental/05-order-import.md` for full details.

- OrderImport; drop zone; Import button
- Success: message, OK → navigate to order list
- Error: detailed message, Dismiss → remain on view
