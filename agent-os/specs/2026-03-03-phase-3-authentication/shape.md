# Phase 3: Authentication — Shaping Notes

## Scope

Add authentication to Simple Picker: session-based auth with httpOnly cookies, users and credentials in PostgreSQL, login/logout, password change, and two profiles (operator, administrator). Administrators manage users via an admin-only entry in UserMenu. Replace hardcoded operator with authenticated user ID.

## Decisions

- **Token storage** — httpOnly cookie; survives refresh; CORS credentials required
- **Token type** — Session token; stored server-side, lookup per request
- **First admin bootstrap** — Manual SQL; no seed migration or CLI
- **User management UI** — Admin-only entry in UserMenu; regular operators do not see the option
- **Migrations** — Run manually; same as Phase 2, no auto-run on server start
- **Password requirements** — Min 8 chars; any character combination valid

## Context

- **Visuals:** Login page; UserMenu updates (profile label, admin entry); password change modal; admin user management modal/drawer
- **References:** orderStore.ts, UserMenu.tsx, AppShell.tsx, App.tsx, api.ts, orders routes, migrations
- **Product alignment:** Phase 3 of roadmap (simple-picker/agent-os/product/roadmap.md)

## Standards Applied

- javascript/auth — Auth context, ProtectedRoute, credentials-based axios, httpOnly cookie
- api/express-server — Express entry, routes, response envelope, session middleware
- api/axios-layer — Base URL, services per domain, envelope handling, withCredentials
- global/tech-stack — PERN stack, pg driver
