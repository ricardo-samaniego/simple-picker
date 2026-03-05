# Phase 2: Data Persistence — Plan

See parent plan for full task breakdown. This folder contains the spec documentation.

## Summary

- **PostgreSQL for orders** — Migrate order state from localStorage to PostgreSQL; CRUD API; replace orderStore with axios calls
- **References persistence** — References table; persist on import; load from DB; merge/upsert via API; replace referencesStore with API-backed store
- **Dashboard data** — Compute stats in DB; backend `getDashboardStats` endpoint; remove sample-data fallback

## Decisions

| Area | Decision |
|------|----------|
| Subscribe pattern | Remove subscription; refetch on navigation and after mutations |
| Reference upsert | Overwrite existing references by id without prompting user |
| Order import ID collision | Validate on backend; raise error and do not import anything on collision |
| Migrations | Run manually; no auto-run on server start |
