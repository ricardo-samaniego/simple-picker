---
name: Phase 2 Data Persistence Spec
overview: "Shape and document the Phase 2: Data Persistence implementation for Simple Picker — migrating orders and references from localStorage/in-memory to PostgreSQL with Express API, and moving dashboard stats to a backend endpoint."
todos: []
isProject: false
---

# Phase 2: Data Persistence — Specification Plan

## Context

Phase 2 from [simple-picker/agent-os/product/roadmap.md](simple-picker/agent-os/product/roadmap.md):

1. **PostgreSQL for orders** — Migrate order state from localStorage to PostgreSQL; CRUD API; replace orderStore with axios calls
2. **References persistence** — References table; persist on import; load from DB; merge/upsert via API; replace referencesStore with API-backed store
3. **Dashboard data** — Compute stats in DB (orders pending, completed today, cancelled today, received today); backend `getDashboardStats` endpoint; remove sample-data fallback

---

## Current State


| Component           | Storage               | Notes                                                                                                                                                                                                                                          |
| ------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **orderStore**      | localStorage          | [client/src/sections/order-list/orderStore.ts](simple-picker/client/src/sections/order-list/orderStore.ts) — ~15 functions: getOrders, takeOrder, serveOrder, importOrders, subscribe, etc. Order model already has `servedAt`, `cancelledAt`. |
| **referencesStore** | In-memory map         | [client/src/stores/referencesStore.ts](simple-picker/client/src/stores/referencesStore.ts) — getReferences, getReferenceById, mergeReferences. Seeded with ~9 hardcoded refs.                                                                  |
| **Dashboard**       | orderStore + fallback | [client/src/sections/dashboard/getDashboardStats.ts](simple-picker/client/src/sections/dashboard/getDashboardStats.ts) — Uses SAMPLE_STATS when orders.length === 0                                                                            |
| **Server**          | Scaffolded            | [simple-picker/server/](simple-picker/server/) — express, pg, dotenv deps; `main: index.js` but no implementation yet                                                                                                                          |
| **Client API**      | None                  | No `config/`, `services/` or axios setup                                                                                                                                                                                                       |


---

## Architecture

```mermaid
flowchart TB
    subgraph client [Client]
        OrderListPage[OrderListPage]
        PickingPage[PickingPage]
        OrderImportPage[OrderImportPage]
        DashboardPage[DashboardPage]
    end
    
    subgraph stores [API-backed stores]
        orderApi[orders API service]
        refsApi[references API service]
        dashboardApi[dashboard API service]
    end
    
    subgraph backend [Backend]
        Express[Express Server]
        OrdersRoute[/api/orders]
        RefsRoute[/api/references]
        StatsRoute[/api/dashboard/stats]
    end
    
    subgraph db [PostgreSQL]
        OrdersTable[orders + order_lines]
        RefsTable[references]
    end
    
    OrderListPage --> orderApi
    PickingPage --> orderApi
    OrderImportPage --> orderApi
    OrderImportPage --> refsApi
    DashboardPage --> dashboardApi
    
    orderApi --> OrdersRoute
    refsApi --> RefsRoute
    dashboardApi --> StatsRoute
    
    Express --> OrdersRoute
    Express --> RefsRoute
    Express --> StatsRoute
    
    OrdersRoute --> OrdersTable
    RefsRoute --> RefsTable
    StatsRoute --> OrdersTable
```



---

## Task Breakdown

### Task 1: Save Spec Documentation

Create `simple-picker/agent-os/specs/2026-03-03-1430-phase-2-data-persistence/` with:

- **plan.md** — This plan
- **shape.md** — Scope, decisions, context
- **standards.md** — api/express-server, api/axios-layer, relevant standards
- **references.md** — orderStore, referencesStore, getDashboardStats, product-plan data shapes, validateImportJson
- **visuals/** — (none for this phase)

### Task 2: Backend Foundation

- Add `server/index.js` — Express entry, dotenv, `express.json()`
- Add `server/db/pool.js` — pg pool from `DATABASE_URL`
- Add `server/routes/` — Mount point for API routes
- Add `PORT` and `DATABASE_URL` to `.env.example`

### Task 3: Database Schema and Migrations

- Create `orders` table (id, client, reception_date, priority, comments, state, picking_type, reserved_by_operator_id, served_at, cancelled_at, created_at)
- Create `order_lines` table (id, order_id, reference_id, quantity, quantity_picked, location_code)
- Create `references` table (id, description, image_url, ean)
- Migration approach: SQL files in `server/migrations/`; run manually (no auto-run on server start)

### Task 4: Orders API

- `GET /api/orders` — List orders (optional filter by state, pagination)
- `GET /api/orders/:id` — Single order with lines
- `POST /api/orders` — Create order(s) — for import; **on order ID collision: return error, do not import anything**
- `PATCH /api/orders/:id` — Update order (state, reservedByOperatorId, lines quantityPicked, servedAt, cancelledAt)
- Response envelope per [api/express-server](simple-picker/agent-os/standards/api/express-server.md) and [api/axios-layer](simple-picker/agent-os/standards/api/axios-layer.md)

### Task 5: References API

- `GET /api/references` — Return all references as `Record<string, Reference>`
- `POST /api/references/merge` — Upsert references (for import); body: `{ references: Record<string, Reference> }`; overwrite existing by id without prompting

### Task 6: Dashboard Stats API

- `GET /api/dashboard/stats` — Return `{ ordersPending, ordersCompletedToday, ordersCancelledToday, ordersReceivedToday }`
- Compute via SQL (COUNT, date filters on served_at, cancelled_at, reception_date)

### Task 7: Client API Layer

- Add `client/src/config/api.ts` — `REACT_APP_API_URL` or default `http://localhost:3001/api`
- Add `client/src/services/api.ts` — axios instance with baseURL
- Add `client/src/services/orders.ts` — order CRUD functions
- Add `client/src/services/references.ts` — getReferences, mergeReferences
- Add `client/src/services/dashboard.ts` — getDashboardStats

### Task 8: Replace orderStore with API

- Refactor [orderStore.ts](simple-picker/client/src/sections/order-list/orderStore.ts) to call orders API instead of localStorage
- Remove `subscribe` pattern; refetch on navigation and after mutations
- Handle loading/error states
- Update OrderListPage, PickingPage, OrderImportPage, DashboardPage to use new store

### Task 9: Replace referencesStore with API

- Refactor [referencesStore.ts](simple-picker/client/src/stores/referencesStore.ts) to load from references API and call merge API on import
- OrderImportPage: mergeReferences → POST /api/references/merge then proceed with order import

### Task 10: Dashboard and Import Flow

- Dashboard: fetch stats from `GET /api/dashboard/stats`; remove SAMPLE_STATS fallback
- Order import: validate JSON client-side; POST references merge, then POST orders; refresh order list

### Task 11: Seed Data and Dev Setup

- Seed script or migration to insert sample references and optionally sample orders for dev
- Document `DATABASE_URL` and how to run server + client

---

## Standards Applied


| Standard                        | Relevance                                                  |
| ------------------------------- | ---------------------------------------------------------- |
| **api/express-server**          | Express entry, routes, db pool, response envelope          |
| **api/axios-layer**             | Client axios setup, envelope handling, services per domain |
| **global/tech-stack**           | PERN stack, CRA, pg driver                                 |
| **javascript/state-management** | Avoid extra libs; keep subscribe/refresh pattern           |


---

## References


| Location                                                                                      | Relevance                                           |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| [orderStore.ts](simple-picker/client/src/sections/order-list/orderStore.ts)                   | Full list of order operations to mirror in API      |
| [referencesStore.ts](simple-picker/client/src/stores/referencesStore.ts)                      | Reference shape and merge behavior                  |
| [getDashboardStats.ts](simple-picker/client/src/sections/dashboard/getDashboardStats.ts)      | Stats computation logic to move to backend          |
| [validateImportJson.ts](simple-picker/client/src/sections/order-import/validateImportJson.ts) | Import payload shape; references + orders structure |
| [types.ts](simple-picker/client/src/sections/order-list/types.ts)                             | Order, OrderLine, Reference interfaces              |
| [product-plan/data-shapes](simple-picker/product-plan/data-shapes/)                           | Canonical data shapes                               |


---

## Decisions


| Area                          | Decision                                                                 |
| ----------------------------- | ------------------------------------------------------------------------ |
| **Subscribe pattern**         | Remove subscription; refetch on navigation and after mutations           |
| **Reference upsert**          | Overwrite existing references by id without prompting user               |
| **Order import ID collision** | Validate on backend; raise error and do not import anything on collision |
| **Migrations**                | Run manually; no auto-run on server start                                |


