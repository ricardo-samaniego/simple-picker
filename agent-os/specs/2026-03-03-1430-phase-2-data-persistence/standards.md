# Standards for Phase 2: Data Persistence

The following standards apply to this work.

---

## api/express-server

Express API server. Use `pg` for PostgreSQL.

- Entry: `server/index.js`
- dotenv for env vars (`PORT`, `DATABASE_URL`)
- express.json() for JSON body parsing
- `routes/` for route modules, `db/` for pool and helpers
- Response envelope: `{ success: true, data }` or `{ success: false, error: { code, message } }`
- Async route handlers, centralize DB pool

---

## api/axios-layer

- Base URL from `REACT_APP_API_URL` or default `http://localhost:3001/api`
- One axios instance in `services/api.ts`
- One service per domain: orders, references, dashboard
- Expect envelope responses; check `success` first
