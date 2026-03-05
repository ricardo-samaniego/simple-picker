# Standards for Phase 3: Authentication

The following standards apply to this work.

---

## javascript/auth

Use Context for auth state. Protect routes. Session via httpOnly cookie.

- Auth context: store user; expose login, logout, changePassword via useAuth()
- Token in httpOnly cookie; avoid localStorage for tokens (XSS risk)
- Protected routes: redirect unauthenticated to login
- Axios: withCredentials: true; on 401 clear auth and redirect

---

## api/express-server

Express API server. Use pg for PostgreSQL.

- Entry: server/index.js
- dotenv for env vars (PORT, DATABASE_URL, SESSION_SECRET)
- express.json() for JSON body parsing
- routes/ for route modules, db/ for pool and helpers
- Response envelope: { success: true, data } or { success: false, error: { code, message } }
- Session middleware for session storage; cookie config (httpOnly, secure, sameSite)

---

## api/axios-layer

- Base URL from REACT_APP_API_URL or default http://localhost:3001/api
- One axios instance in services/api.ts
- withCredentials: true for cookie-based sessions
- One service per domain: auth, users, orders, references, dashboard
- Expect envelope responses; check success first
