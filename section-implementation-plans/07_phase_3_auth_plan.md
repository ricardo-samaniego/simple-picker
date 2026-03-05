---
name: Phase 3 Auth Spec
overview: "Shape the Phase 3 (Authentication) specifications for simple-picker following the Phase 2 spec structure: scope, decisions, context, standards, references, and a task breakdown."
todos: []
isProject: false
---

# Phase 3: Authentication — Spec Shaping Plan

## Context Summary

- **Phase 1 (MVP):** Shell, Order List, Picking View, Dashboard, Order Import — completed
- **Phase 2 (Data Persistence):** PostgreSQL, Express CRUD API, axios services — completed
- **Phase 3 (Authentication):** Token auth, users in DB, login/logout, profiles (operator/admin), user management

Current auth-related code:

- `orderStore.ts`: `getCurrentOperatorId()` returns hardcoded `'operator'`
- `App.tsx`: `user={{ name: 'Operator' }}`, `onLogout` and `onPasswordChange` are no-ops
- `UserMenu.tsx`: Already has user, onPasswordChange, onLogout props; shows "Operator" label
- `orders` routes: use `reserved_by_operator_id` (TEXT) — will map to user IDs

Existing standards:

- [agent-os/standards/javascript/auth.md](c:/Users/ricar/Documents/Projects/simple-picker/agent-os/standards/javascript/auth.md): Auth Context, ProtectedRoute, axios interceptor, token in memory or httpOnly cookie

---

## Spec Structure (mirror Phase 2)

Create `agent-os/specs/2026-03-03-phase-3-authentication/` with:

- **shape.md** — Scope, decisions, context, standards applied
- **plan.md** — Summary, decisions table, task breakdown
- **standards.md** — Standards that apply (auth, express-server, axios-layer, etc.)
- **references.md** — Files to reference or replace (orderStore, UserMenu, AppShell, App, api.ts, migrations, orders routes)

---

## Scope (from roadmap)

1. **Token auth** — Session tokens stored in httpOnly cookie. Login sets cookie; client sends credentials on requests. On 401, clear auth and redirect to login.
2. **Users and profiles in DB** — `users` and credentials tables. Hash passwords (bcrypt). Persist user data (username, display_name, profile).
3. **Login screen** — Username + password form. Submit to login endpoint; on success, store token and user, redirect to app. Redirect unauthenticated users to login.
4. **Logout** — UserMenu "Logout" clears session and user, redirects to login.
5. **Password change** — User menu "Password change" modal: current + new password; API endpoint validates and updates.
6. **Profiles** — `operator` and `administrator`. Administrators can add, delete, edit users (name, password, profile). User management exposed as admin-only entry in UserMenu (operators do not see it).
7. **Remove hardcoded operator** — Replace `getCurrentOperatorId()` with authenticated user ID. User menu displays actual user name and profile.

---

## Decisions

| Area | Decision |
|------|----------|
| Token storage | httpOnly cookie — survives refresh; CORS credentials required |
| Token type | Session token — stored server-side, lookup per request |
| First admin bootstrap | Manual SQL — no seed migration or CLI |
| User management UI | Admin-only entry in UserMenu; regular operators do not see the option |
| Migrations | Run manually — same as Phase 2, no auto-run on server start |
| Password requirements | Min 8 chars; any character combination valid |

---

## Architecture (high level)

```mermaid
flowchart TB
    subgraph client [Client]
        LoginPage[Login Page]
        ProtectedApp[Protected App Routes]
        AuthContext[AuthContext]
        AxiosInterceptor[Axios Interceptor]
        UserMenu[UserMenu]
        AdminUsers[Admin User Mgmt]
    end
    
    subgraph server [Server]
        AuthRoutes[/api/auth: login logout changePassword]
        UsersRoutes[/api/users: CRUD - admin only]
        ProtectedRoutes[/api/orders references dashboard - require token]
    end
    
    subgraph db [DB]
        users[(users)]
        credentials[(credentials)]
    end
    
    LoginPage -->|POST login| AuthRoutes
    AuthRoutes --> users
    AuthRoutes --> credentials
    AuthContext -->|user state| AxiosInterceptor
    AxiosInterceptor -->|credentials include cookie| ProtectedRoutes
    ProtectedRoutes -->|401| AuthContext
    AuthContext -->|redirect| LoginPage
    UserMenu -->|logout| AuthContext
    AdminUsers -->|admin only| UsersRoutes
    UsersRoutes --> users
    UsersRoutes --> credentials
```



---

## Tasks (preliminary breakdown)

1. **DB migrations** — Add `users` (id, username, display_name, profile), `credentials` (user_id, password_hash). Link `orders.reserved_by_operator_id` to `users.id` (FK optional for backwards compat).
2. **Auth API** — `POST /api/auth/login` (sets httpOnly session cookie), `POST /api/auth/logout` (clears cookie), `POST /api/auth/change-password`. Middleware to verify session and attach `req.user`.
3. **Users API** — `GET/POST/PATCH/DELETE /api/users` — admin-only; list, create, update, delete users.
4. **Client AuthContext** — `user`, `login`, `logout`, `changePassword`; user from cookie-backed session (e.g. GET /api/auth/me on load).
5. **Axios** — `withCredentials: true` for cookie; on 401 clear auth and redirect to login.
6. **Login page** — Username + password form; call login API; on success set auth state and navigate to app.
7. **Protected routes** — Wrap app routes; redirect unauthenticated to `/login`.
8. **User menu integration** — Wire `user` from AuthContext; `onLogout` and `onPasswordChange` call auth methods.
9. **Remove hardcoded operator** — Replace `getCurrentOperatorId()` with `useAuth().user.id`.
10. **Admin user management** — Modal/drawer opened from UserMenu (admin-only entry); list users, add, edit, delete.
11. **Bootstrap first admin** — Document manual SQL for creating first admin user; no seed or CLI.

---

## Deliverables

- Spec folder: `agent-os/specs/2026-03-03-phase-3-authentication/` with shape.md, plan.md, standards.md, references.md
- User decisions captured in plan.md Decisions table
- Ready for implementation after decisions are confirmed

