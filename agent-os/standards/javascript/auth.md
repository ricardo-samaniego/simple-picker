# Auth

Use Context for auth state. Protect routes. Attach tokens via axios interceptors.

## Auth context

- Store `user` and `token` (or `isAuthenticated`)
- Provide login/logout; expose via `useAuth()`
- Keep token in memory or httpOnly cookie; avoid localStorage for tokens (XSS risk)

## Protected routes

- Wrap routes that require auth; redirect to login if unauthenticated
- Use `ProtectedRoute` component that checks `useAuth()`

## API

- Attach token in axios interceptor: `Authorization: Bearer <token>`
- On 401: clear auth state, redirect to login
- Handle token refresh if backend supports it

## Rules

- Login page outside protected area
- Persist session per backend design (JWT in memory, or session cookie)
- Logout clears client state; invalidate server session when possible
