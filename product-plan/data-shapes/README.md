# UI Data Shapes

These types define the shape of data that the UI components expect to receive as props. They represent the **frontend contract** — what the components need to render correctly.

How you model, store, and fetch this data on the backend is an implementation decision. You may combine, split, or extend these types to fit your architecture.

## Entities

- **Order** — A customer order to be picked. Has metadata (client, comments, priority, reception date), state (Pending, In Progress, Served, Cancelled), picking type, optional operator reservation, and order lines. (used in: order-list, picking-view)
- **OrderLine** — A single line within an order. Specifies reference (product), quantity to pick, location code, and quantity already picked. (used in: order-list, picking-view)
- **Reference** — A product or SKU. Has ID, description, optional image URL, EAN, comments, or variant data. (used in: order-list, picking-view, order-import)
- **OrderListRow** — Order with linesServed and linesTotal derived. (used in: order-list)
- **DashboardStats** — Aggregated warehouse order counts: pending, completed today, cancelled today, received today. (used in: dashboard)
- **NavCard** — A navigation card linking to a section (title, description, href). (used in: dashboard)

## Per-Section Types

Each section includes its own `types.ts` with the full interface definitions:

- `sections/order-list/types.ts`
- `sections/picking-view/types.ts`
- `sections/dashboard/types.ts`
- `sections/order-import/types.ts`

## Combined Reference

See `overview.ts` for all entity types aggregated in one file.
