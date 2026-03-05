# Express Server

Express API server. Use `pg` for PostgreSQL.

## Setup

- Entry: `server/index.js` (or `index.ts` for TypeScript)
- `dotenv` for env vars (`PORT`, `DATABASE_URL`)
- `express.json()` for JSON body parsing

## Structure

- `routes/` — Route modules (e.g. `routes/items.js`)
- `db/` or `lib/` — DB connection, query helpers
- Mount routes: `app.use('/api/items', itemsRouter)`

## Response Envelope

Match client expectation (see `api/axios-layer`):

```js
res.json({ success: true, data: result })
res.status(400).json({ success: false, error: { code: 'VAL_001', message: '...' } })
```

## Rules

- Use async route handlers; wrap in error middleware
- Centralize DB pool in one module
- Use env for all secrets and URLs
