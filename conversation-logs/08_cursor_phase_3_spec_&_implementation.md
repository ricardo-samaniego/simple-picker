# Simple-picker phase 3 specifications
_Exported on 3/3/2026 at 19:12:06 GMT+1 from Cursor (2.5.26)_

---

**User**

/shape-spec let's shape the specifications for simple-picker phase 3

---

**Cursor**


Creating the Phase 3 specification plan from the Phase 2 structure and roadmap.


---

**User**

answers to open questions:
1. httpOnly cookie
2. session token
3. manual SQL
4. admin only entry on user menu. Regular operators do not have this option shown
5. yes, run manually
6. 8+ chars, any character combination is valid


---

**Cursor**


The plan has been updated with your decisions:

**Decisions**

| Area | Decision |
|------|----------|
| Token storage | httpOnly cookie — survives refresh; CORS credentials required |
| Token type | Session token — stored server-side, looked up per request |
| First admin bootstrap | Manual SQL — no seed migration or CLI |
| User management UI | Admin-only entry in UserMenu; regular operators do not see it |
| Migrations | Run manually — same as Phase 2, no auto-run on server start |
| Password requirements | Min 8 chars; any character combination valid |

The scope, architecture diagram, and task list have been updated to match: session-based auth with httpOnly cookies, `withCredentials: true` for axios, user management via an admin-only UserMenu entry, and manual SQL for bootstrapping the first admin.

Ready to create the spec folder and implementation when you want to proceed.

---

**User**

ok, proceed

---

**Cursor**


Phase 3 spec files are in place. Created:

**`agent-os/specs/2026-03-03-phase-3-authentication/`**

- **shape.md** — Scope, decisions, context, and standards
- **plan.md** — Summary, decisions table, and task list
- **standards.md** — References to auth, express-server, and axios-layer
- **references.md** — Existing files to update and new files to add

Decisions (httpOnly cookie, session token, manual SQL for first admin, admin-only UserMenu entry, manual migrations, 8+ char passwords) are included in `shape.md` and `plan.md`.

You can start implementing Phase 3 from this spec.

---

**User**

ok, start phase 3 implementation

---

**Cursor**


Phase 3 (Authentication) is implemented. Summary of changes:

## Backend (Express + PostgreSQL)

- **`server/migrations/003_users_credentials.sql`** — Adds `users` and `credentials` tables
- **`server/migrations/004_session.sql`** — Adds `session` table for connect-pg-simple
- **`server/middleware/session.js`** — Express session with pg store, httpOnly cookie
- **`server/middleware/auth.js`** — `requiresAuth` and `requiresAdmin` middleware
- **`server/routes/auth.js`** — Login, logout, `GET /me`, change-password
- **`server/routes/users.js`** — CRUD for users (admin-only)
- **`server/index.js`** — Session middleware, CORS credentials, auth and users routes; orders/references/dashboard protected with `requiresAuth`

## Client (React + TypeScript)

- **`client/src/contexts/AuthContext.tsx`** — Auth state, login, logout, changePassword
- **`client/src/services/auth.ts`** — Auth API calls
- **`client/src/services/users.ts`** — Users API calls
- **`client/src/services/api.ts`** — `withCredentials: true`, 401 interceptor
- **`client/src/sections/login/LoginPage.tsx`** — Username/password login form
- **`client/src/components/PasswordChangeModal.tsx`** — Password change dialog
- **`client/src/components/UserManagementModal.tsx`** — Admin-only user management (add, edit, delete)
- **`client/src/App.tsx`** — Protected routes, login route, auth wiring
- **`client/src/components/shell/UserMenu.tsx`** — Profile label (Operator/Administrator), “Manage users” for admins
- **`client/src/components/shell/AppShell.tsx`** — `onManageUsers` prop
- **`client/src/sections/order-list/OrderListPage.tsx`** — Uses `useAuth().user.id` for `reservedByOperatorId`
- **`client/src/services/orders.ts`** — `takeOrder(orderId, operatorId)`
- Removed **`orderStore.ts`** (no longer used)

## How to run

1. Run migrations including Phase 3:
   ```bash
   psql $DATABASE_URL -f server/migrations/003_users_credentials.sql
   psql $DATABASE_URL -f server/migrations/004_session.sql
   ```

2. Create the first admin (example; use `require('bcrypt').hashSync('yourpassword', 10)` to generate the hash):
   ```sql
   INSERT INTO users (id, username, display_name, profile)
   VALUES (gen_random_uuid(), 'admin', 'Administrator', 'administrator');
   INSERT INTO credentials (user_id, password_hash)
   SELECT id, crypt('yourpassword', gen_salt('bf')) FROM users WHERE username = 'admin';
   ```
   On PostgreSQL, you can use the `pgcrypto` extension. See `server/migrations/README.md` for details.

3. Add to server `.env`: `SESSION_SECRET` and `CORS_ORIGIN` (default `http://localhost:3000`).

4. Start server and client as before. The app will show the login page; after login, operators see the normal UI and administrators see the “Manage users” option in the user menu.

---

**User**

env file is in simple-picker\server Execute instruction 3. 

---

**Cursor**


`SESSION_SECRET` and `CORS_ORIGIN=http://localhost:3000` are now in `simple-picker/server/.env`. Update `SESSION_SECRET` before deploying to production.

---

**User**

create an SQL script for manually adding an operator with username "operator"

---

**Cursor**


Added `server/migrations/005_seed_operator.sql`. It:

1. Enables the `pgcrypto` extension (for bcrypt)
2. Inserts a user with username `"operator"` and profile `operator`
3. Inserts credentials with bcrypt-hashed password `"changeme"`

Change the password before running:

```powershell
# Edit 005_seed_operator.sql and replace 'changeme' with your password, then:
psql -U postgres -d simple-picker-db -f server/migrations/005_seed_operator.sql
```

If the operator user already exists, the first insert is skipped and the password is not changed.

