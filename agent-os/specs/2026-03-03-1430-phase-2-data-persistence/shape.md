# Phase 2: Data Persistence — Shaping Notes

## Scope

Migrate Simple Picker from localStorage/in-memory storage to PostgreSQL-backed REST API. Orders, order lines, and references move to the database. Dashboard stats computed on backend. Client uses axios to call API instead of local stores.

## Decisions

- **Subscribe pattern** — Remove subscription; refetch on navigation and after mutations
- **Reference upsert** — Overwrite existing references by id without prompting
- **Order import ID collision** — Backend validates; on collision, return error and do not import
- **Migrations** — Run manually

## Context

- **Visuals:** None
- **References:** orderStore.ts, referencesStore.ts, getDashboardStats.ts, validateImportJson.ts, types.ts
- **Product alignment:** Phase 2 of roadmap (simple-picker/agent-os/product/roadmap.md)

## Standards Applied

- api/express-server — Express entry, routes, db pool, response envelope
- api/axios-layer — Client axios setup, envelope handling, services per domain
- global/tech-stack — PERN stack, pg driver
- javascript/state-management — Avoid extra libs; refetch pattern
