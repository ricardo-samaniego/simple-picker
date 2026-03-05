# Shape specifications discussion
_Exported on 3/3/2026 at 16:33:03 GMT+1 from Cursor (2.5.26)_

---

**User**

/shape-spec

---

**Cursor**


Running the **Shape Spec** workflow — gathering context and structuring the plan for significant work. We're in plan mode, so proceeding with the process. Starting Step 1:


---

**User**

let's shape the specifications for phase 2

---

**Cursor**


Exploring the simple-picker codebase to understand the current implementation and structure:



Creating the Phase 2 spec plan:


---

**User**

Answers to open questions:
1. b
2. yes, overwrite without prompting the user
3. some validation: raise error and do not import anything on order ID collision
4. will do it manually

---

**Cursor**


Updated the plan with your decisions:

1. **Subscribe pattern** — Refetch on navigation and after mutations; remove the subscription pattern.
2. **Reference upsert** — Overwrite existing references by id without prompting.
3. **Order import ID collision** — Backend checks for conflicts; on collision, return an error and do not import anything.
4. **Migrations** — Run manually; no auto-run on server start.

The "Open Questions" section is now a "Decisions" table, and Tasks 3, 4, 5, and 8 reflect these choices.

---

**User**

ok, proceed with the build

---

**Cursor**


Creating the spec documentation, then building the backend and client.



Renaming `references` (a SQL reserved word) to `product_references`.



Fixing the orders POST (add transaction) and PATCH (line update logic):



Updating the backend to reset line quantity_picked when cancelling or resending an order:



Updating the orders service so updateLineQuantityPicked fetches the order, increments the line's quantity, and patches:



Refactoring pages to use the API. Reading the remaining pages:



Checking OrderListPage pagination logic:



Updating the backend to use cumulative pagination to match the original behavior:



Checking for a PickingView `types` import issue.



Phase 2: Data Persistence is implemented. Summary:

## Summary

### Backend (Express + PostgreSQL)

- **`server/index.js`** — Express app with CORS, JSON body parser, and route wiring  
- **`server/db/pool.js`** — PostgreSQL connection pool via `pg`  
- **`server/routes/orders.js`** — Orders CRUD and import with ID collision check  
- **`server/routes/references.js`** — References list and merge (upsert)  
- **`server/routes/dashboard.js`** — Dashboard stats endpoint  
- **`server/migrations/001_initial_schema.sql`** — Orders, `order_lines`, `product_references`  
- **`server/migrations/002_seed_references.sql`** — Seed reference data  
- **`server/.env.example`** — Example env config  

### Client (React + TypeScript)

- **`client/src/config/api.ts`** — API base URL  
- **`client/src/services/api.ts`** — Axios instance  
- **`client/src/services/orders.ts`** — Order API wrapper  
- **`client/src/services/references.ts`** — References API wrapper  
- **`client/src/services/dashboard.ts`** — Dashboard stats API wrapper  
- **`orderStore.ts`** — Reduced to `getCurrentOperatorId()` (until Phase 3)  
- **Pages** — OrderList, Picking, Order Import, and Dashboard wired to the API  

### Spec

- **`agent-os/specs/2026-03-03-1430-phase-2-data-persistence/`** — Plan, shape, standards, references  

### How to run

1. Create DB and run migrations:

   ```bash
   createdb simple_picker
   cd server
   psql $env:DATABASE_URL -f migrations/001_initial_schema.sql
   psql $env:DATABASE_URL -f migrations/002_seed_references.sql
   ```

2. Start server: `cd server && npm start`  
3. Start client: `cd client && npm start` (with `REACT_APP_API_URL=http://localhost:3001/api` if needed)

The client build completes successfully. With migrations run and a valid `DATABASE_URL` in `.env`, the server should start and handle requests.

---

**User**

update the roadmap

---

**Cursor**


Updated the roadmap so Phase 2: Data Persistence is marked as completed, with a link to the spec and checkmarks for each item.