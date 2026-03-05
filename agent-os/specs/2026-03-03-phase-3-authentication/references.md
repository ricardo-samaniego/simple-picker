# References for Phase 3: Authentication

## Files to Modify or Replace

### orderStore

- **Location:** client/src/sections/order-list/orderStore.ts
- **Relevance:** getCurrentOperatorId() — replace with useAuth().user.id; remove or repurpose
- **Key patterns:** CURRENT_OPERATOR_ID hardcoded as 'operator'

### UserMenu

- **Location:** client/src/components/shell/UserMenu.tsx
- **Relevance:** Add admin-only "Manage users" entry; wire user, onLogout, onPasswordChange from AuthContext
- **Key patterns:** user.name, profile label (show Operator vs Administrator), onPasswordChange, onLogout

### AppShell

- **Location:** client/src/components/shell/AppShell.tsx
- **Relevance:** user prop from AuthContext; onLogout, onPasswordChange handlers
- **Key patterns:** user default { name: 'Operator' }; pass handlers to UserMenu

### App

- **Location:** client/src/App.tsx
- **Relevance:** Wrap in AuthProvider; protected routes; login route; wire AppShell to auth
- **Key patterns:** Routes, user/onLogout/onPasswordChange currently no-ops

### api

- **Location:** client/src/services/api.ts
- **Relevance:** Add withCredentials: true; 401 interceptor to clear auth and redirect
- **Key patterns:** axios.create({ baseURL })

### server/index.js

- **Location:** server/index.js
- **Relevance:** Add session middleware; CORS credentials; auth and users routes
- **Key patterns:** app.use routes; CORS headers (may need specific origin for credentials)

### orders routes

- **Location:** server/routes/orders.js
- **Relevance:** Protect with auth middleware; reserved_by_operator_id maps to user id
- **Key patterns:** takeOrder, releaseOrder use reservedByOperatorId

### migrations

- **Location:** server/migrations/
- **Relevance:** New migration for users and credentials tables
- **Key patterns:** 001_initial_schema.sql structure; run manually

## New Files

- client/src/contexts/AuthContext.tsx
- client/src/sections/login/LoginPage.tsx
- client/src/sections/admin/UserManagementModal.tsx (or similar)
- client/src/services/auth.ts
- client/src/services/users.ts
- server/routes/auth.js
- server/routes/users.js
- server/middleware/session.js (or inline)
- server/migrations/003_users_credentials.sql
