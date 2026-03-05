# Phase 3: Authentication — Plan

See parent plan for full task breakdown. This folder contains the spec documentation.

## Summary

- **Session auth** — Login sets httpOnly session cookie; client sends credentials; on 401, redirect to login
- **Users in DB** — users and credentials tables; bcrypt; profiles operator/administrator
- **Login screen** — Username + password; redirect unauthenticated users
- **Logout & password change** — UserMenu actions; API endpoints
- **User management** — Admin-only entry in UserMenu; modal/drawer to list, add, edit, delete users
- **Remove hardcoded operator** — Replace getCurrentOperatorId() with authenticated user ID

## Decisions

| Area | Decision |
|------|----------|
| Token storage | httpOnly cookie — survives refresh; CORS credentials required |
| Token type | Session token — stored server-side, lookup per request |
| First admin bootstrap | Manual SQL — no seed migration or CLI |
| User management UI | Admin-only entry in UserMenu; regular operators do not see the option |
| Migrations | Run manually — same as Phase 2, no auto-run on server start |
| Password requirements | Min 8 chars; any character combination valid |

## Tasks

1. **DB migrations** — Add users (id, username, display_name, profile), credentials (user_id, password_hash). Optional FK: orders.reserved_by_operator_id → users.id.
2. **Auth API** — POST /api/auth/login (sets httpOnly session cookie), POST /api/auth/logout (clears cookie), POST /api/auth/change-password. Middleware to verify session and attach req.user.
3. **Users API** — GET/POST/PATCH/DELETE /api/users — admin-only; list, create, update, delete users.
4. **Client AuthContext** — user, login, logout, changePassword; restore user from session (e.g. GET /api/auth/me on load).
5. **Axios** — withCredentials: true; on 401 clear auth and redirect to login.
6. **Login page** — Username + password form; call login API; on success set auth state and navigate to app.
7. **Protected routes** — Wrap app routes; redirect unauthenticated to /login.
8. **User menu integration** — Wire user from AuthContext; onLogout and onPasswordChange call auth methods.
9. **Remove hardcoded operator** — Replace getCurrentOperatorId() with useAuth().user.id.
10. **Admin user management** — Modal/drawer from UserMenu (admin-only entry); list users, add, edit, delete.
11. **Bootstrap first admin** — Document manual SQL for creating first admin; no seed or CLI.
