# Standards discovery
_Exported on 3/1/2026 at 17:39:50 GMT+1 from Cursor (2.5.26)_

**User**

/discover-standards focusing on simple-picker project as an example. Ignore other projects on the projects folder

---

**Cursor**

---

**Simple-picker analysis**

The `simple-picker` project looks like a fresh Create React App setup:

- **Client:** `client/` — React 19, axios, testing-library
- **Layout:** Default `App.js`, `index.js`, `reportWebVitals`, `App.test.js`
- **Structure:** Standard CRA layout, no custom app structure yet

There are almost no custom or opinionated patterns yet, mainly framework defaults. That limits how much can be turned into standards.

---

**Possible directions**

1. **Run discover-standards anyway** — Draft standards for things that *might* evolve (e.g. client layout, testing style, API usage), even if not established yet.

2. **Use simple-picker-design as the reference** — It has richer structure (product/sections, spec.md, loaders, previews). We could define standards from that and assume simple-picker will adopt them as it grows.

3. **Pause** — Add more code to simple-picker first, then rerun discover-standards when there are real patterns.

Which option do you prefer?

---

**User**

option 1. Focus on simple-picker and totally ignore simple-picker-design. Let's do what we can with the reduced code base of simple-picker and draft stardads for things that might evolve, using your knowledge of commonly accepted best practices for this technology stack

---

**Cursor**

Identifying areas to document, using common best practices for React 19 + CRA + axios + Testing Library.

---

**Proposed focus areas**

1. **Project structure** — How to organize `src/` as it grows: `components/`, `services/`, `hooks/`, `utils/`, `pages/` (or similar)

2. **API layer (axios)** — Base URL, interceptors, error handling, response format, centralizing calls in service modules

3. **React components** — Function components, file naming, exports, colocating styles/tests

4. **Testing (Testing Library)** — Query order (roles, labels before `data-testid`), `userEvent` for interactions, testing behavior over implementation

5. **Entry and app setup** — `index.js` bootstrapping, StrictMode, routing, and top-level layout

Which area should we document first?  
Options: 1–5, or e.g. “all” / “1, 2, 4”.

---

**User**

all

---

**Cursor**

Processing all five, one at a time. Starting with **Standard 1: Project structure**.

---

**Standard 1: Project structure**

Quick clarification:

- How do you want to name and group top-level folders (e.g. `src/components/`, `src/services/`, `src/hooks/`, `src/utils/`, `src/pages/` or `src/views/`)? Do you prefer feature-based folders or the layout above?

---

**User**

the layout above

---

**Cursor**

Here’s a draft for Standard 1:

---

**Draft for `global/project-structure.md`**

```markdown
# Project Structure

Organize `src/` by type as the app grows.

## Folders

- `src/components/` — Reusable UI components
- `src/pages/` — Route-level/container components
- `src/services/` — API calls, external integrations (e.g. axios modules)
- `src/hooks/` — Custom React hooks
- `src/utils/` — Pure helpers, no side effects

## Rules

- One component per file; filename matches component (e.g. `Button.js`, `OrderList.js`)
- Group related components in subfolders when needed (e.g. `components/order/OrderCard.js`)
- Keep `App.js` at root; use `pages/` for route-level screens
- Place shared constants in `utils/constants.js` or a dedicated `constants/` folder
```

---

Create this file? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Created `agent-os/standards/global/project-structure.md`.

---

**Standard 2: API layer (axios)**

Two questions before drafting:

1. Will the API use a consistent envelope (e.g. `{ success, data, error }`), or raw JSON responses?
2. Where should the API base URL live (env var like `REACT_APP_API_URL`, config file, or something else)?

---

**User**

clarify question 1 for me

---

**Cursor**

**Question 1 — API response envelope**

**Envelope (structured wrapper):**

```json
{
  "success": true,
  "data": { "id": "123", "client": "Acme" }
}
```

or on error:

```json
{
  "success": false,
  "error": { "code": "AUTH_001", "message": "Unauthorized" }
}
```

- Same shape for all responses; frontend checks `success` then reads `data` or `error`.
- Requires backend and frontend to both use this format.

**Raw JSON (no wrapper):**

- Success: `{ "id": "123", "client": "Acme" }`
- Error: HTTP status + error body (e.g. `{ "message": "..." }`)
- Frontend uses HTTP status and the body as returned.
- More flexible, works with any REST API.

Which do you want: **envelope** or **raw JSON**?

---

**User**

1. envelope
2. in a config file

---

**Cursor**

**Draft for `api/axios-layer.md`**

```markdown
# API Layer (axios)

Use axios for HTTP; centralize in `src/services/`. Expect envelope responses.

## Response Envelope

```json
{ "success": true, "data": { ... } }
{ "success": false, "error": { "code": "...", "message": "..." } }
```

- Check `success` first; read `data` or `error` accordingly
- Error responses must include both `code` and `message`

## Configuration

Base URL in a config file (e.g. `src/config/api.js`):

```js
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api'
```

Create a configured axios instance in `src/services/api.js`:

```js
import axios from 'axios'
import { API_BASE_URL } from '../config/api'

const api = axios.create({ baseURL: API_BASE_URL })
export default api
```

## Rules

- All API calls go through `api` from `services/api.js`; no direct axios calls elsewhere
- One service module per domain: `services/orders.js`, `services/auth.js`
- Interceptors handle auth tokens, request/response transforms if needed
```

Create this file? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Created `agent-os/standards/api/axios-layer.md`.

---

**Standard 3: React components**

A couple of clarifying points before drafting:

1. Use function components only (no class components)?
2. For styles, prefer separate `.css` files colocated with the component, or CSS Modules / other approach?

---

**User**

1. function components only
2. separate css files

---

**Cursor**

**Draft for `javascript/react-components.md`**

```markdown
# React Components

Use function components only. Colocate each component with its own CSS file.

## Rules

- Function components only; no class components
- Default export for the component; named exports for subcomponents if needed
- File naming: `ComponentName.js` + `ComponentName.css`
- Colocate: `Button.js` and `Button.css` in the same folder

## Structure

```jsx
import './Button.css'

function Button({ label, onClick }) {
  return <button className="Button" onClick={onClick}>{label}</button>
}

export default Button
```

## Props

- Destructure props in the signature
- Use default values for optional props: `function Card({ title = '' })`

## CSS

- One `.css` file per component; import in the component file
- Use a scoping class matching the component name (e.g. `.Button`) to reduce clashes
```

Create this file? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Created `agent-os/standards/javascript/react-components.md`.

---

**Standard 4: Testing (Testing Library)**

One clarification before drafting:

- How strongly do you want to avoid `data-testid`? For example:
  - Prefer semantic queries (role, label) and only use `data-testid` when nothing else works
  - Use `data-testid` freely for stable selectors
  - Or match whatever works best for each test?

---

**User**

Use your knowledge about the commonly accepted best practices for this topic and derive my standards from that.

---

**Cursor**

**Draft for `testing/testing-library.md`**

```markdown
# Testing (Testing Library)

Test behavior from the user's perspective. Prefer semantic queries; avoid implementation details.

## Query Priority

Prefer in this order:

1. `getByRole` — Accessible roles (button, link, heading, etc.)
2. `getByLabelText` — Form fields via label
3. `getByPlaceholderText` — When no label
4. `getByText` — Visible text
5. `getByDisplayValue` — Current value of form elements
6. `getByAltText` — Images
7. `getByTitle` — title attribute
8. `getByTestId` — Last resort when nothing else fits

Use `screen` for queries: `screen.getByRole('button', { name: /submit/i })`

## Interactions

- Use `userEvent` over `fireEvent` (closer to real user behavior)
- `await userEvent.click(element)` for clicks; `userEvent.type()` for typing

## Rules

- Test behavior and user flows, not implementation (no asserting on internal state)
- One test file per component: `ComponentName.test.js` next to the component
- Async: use `findBy*` or `waitFor` instead of `getBy*` + manual waits
- Wrap in `render()` from Testing Library; no need for a separate Router unless the component uses routing
```

Create this file? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Created `agent-os/standards/testing/testing-library.md`.

---

**Standard 5: Entry and app setup**

Draft based on common best practices for CRA + React:

---

**Draft for `global/entry-setup.md`**

```markdown
# Entry and App Setup

Keep `index.js` minimal. Use `App.js` as the root component.

## index.js

- Create root with `ReactDOM.createRoot`
- Wrap in `React.StrictMode`
- Render `App`; no routing or providers here
- Import global styles (`index.css`)

## App.js

- Root layout; handles providers (Router, theme, etc.) when added
- Renders top-level structure or route outlet

## Rules

- Add Router in `App.js` when needed, not in `index.js`
- Providers (context, theme) wrap children in `App.js`
- Keep `index.js` under ~15 lines
```

---

Create this file? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Updating the index:


Created `agent-os/standards/global/entry-setup.md` and updated `agent-os/standards/index.yml`.

---

**Standards added for simple-picker**

- `global/project-structure.md` — src/ layout
- `api/axios-layer.md` — Axios, envelope responses, services
- `javascript/react-components.md` — Function components, colocated CSS
- `testing/testing-library.md` — Query order, `userEvent`, behavior
- `global/entry-setup.md` — `index.js` and `App.js` setup

Continue with more areas, or stop here?

---

**User**

continue

---

**Cursor**

Identifying additional areas to document:


Here are more areas to document:

---

**1. State management** — When to use `useState`, lift state, `useReducer`, or Context. Avoid global state until needed.

**2. Error handling** — API failures, error boundaries, and user-facing feedback.

**3. Routing** — React Router usage when navigation is introduced (routes, layout, lazy loading).

**4. Naming conventions** — Files, components, variables, and constants.

---

Which area should we focus on next?  
(Pick one, or suggest another area.)

---

**User**

all

---

**Cursor**

Processing all four. Starting with **Standard 6: State management**.

---

**Standard 6: State management**

Clarifying question:

- Do you expect to add a global state library (Redux, Zustand, Jotai, etc.) later, or stick with React built-ins (useState, useReducer, Context) for the foreseeable future?

---

**User**

stick with react built-ins. Avoid unnecesary dependencies

---

**Cursor**

Draft for Standard 6:

---

**Draft for `javascript/state-management.md`**

```markdown
# State Management

Use React built-ins only. Avoid extra state libraries unless clearly needed.

## When to use what

- **useState** — Local UI state (open/closed, input value)
- **useReducer** — Complex local state or when next state depends on previous
- **Context** — Shared state (theme, auth) used across distant components
- **Lifting state** — Share state between siblings; keep it as low as possible

## Rules

- Start local; lift only when multiple components need the same state
- Add Context only when prop drilling gets unwieldy (3+ levels)
- Keep Context small and scoped; split by concern (AuthContext, ThemeContext)
- No Redux/Zustand/etc. until built-ins are clearly not enough
```

---

Create this file? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Created `agent-os/standards/javascript/state-management.md`.

---

**Standard 7: Error handling**

Two quick questions:

1. How should API errors be surfaced in the UI? (e.g. inline error messages, toast/notification, error boundary fallback)
2. Do you want React error boundaries documented, or only API error handling?

---

**User**

1. toasts
2. both

---

**Cursor**

**Draft for `javascript/error-handling.md`**

```markdown
# Error Handling

Surface API errors via toasts. Use error boundaries for UI crashes.

## API errors

- Catch failures in service calls; return or throw so callers can handle
- Show user-facing messages with toasts (e.g. lightweight lib or custom toast component)
- Map envelope `error.code` / `error.message` to toast text
- Log full error on the client for debugging; do not expose stack traces to users

## Error boundaries

- Wrap route-level or critical sections in error boundaries
- On error: render fallback UI (retry button, generic message)
- Log `error` and `errorInfo` in `componentDidCatch` (or equivalent in function-component pattern)

```jsx
// Example: wrap page or major section
<ErrorBoundary fallback={<ErrorFallback />}>
  <Page />
</ErrorBoundary>
```

## Rules

- Always handle API errors; never leave unhandled promise rejections
- Use toasts for transient feedback; use inline messages for form validation
```

Create this file? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Created `agent-os/standards/javascript/error-handling.md`.

---

**Standard 8: Routing**

Draft based on common React Router practices (simple-picker doesn’t use routing yet):

---

**Draft for `javascript/routing.md`**

```markdown
# Routing

Use React Router when the app has multiple screens. Add in `App.js`.

## Setup

```jsx
// App.js
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/orders" element={<OrderListPage />} />
      </Routes>
    </BrowserRouter>
  )
}
```

## Rules

- Define routes in `App.js` or a dedicated `Routes.js` component
- One `Route` per page; put page components in `src/pages/`
- Use `Navigate` for redirects; `Link` / `useNavigate` for navigation
- Lazy load heavy pages: `const Orders = lazy(() => import('./pages/OrderListPage'))` with `Suspense`
```

---

Create this file? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Created `agent-os/standards/javascript/routing.md`.

---

**Standard 9: Naming conventions**

Draft based on common React/JS practices:

---

**Draft for `global/naming-conventions.md`**

```markdown
# Naming Conventions

## Files

- Components: `PascalCase.js` (e.g. `OrderList.js`, `Button.js`)
- Utilities, hooks: `camelCase.js` (e.g. `formatDate.js`, `useOrders.js`)
- Constants: `camelCase.js` or `CONSTANTS.js` for all-caps exports

## Components

- PascalCase: `function OrderCard() { }`
- Props: camelCase

## Variables and functions

- camelCase: `orderList`, `fetchOrders`, `isLoading`

## Constants

- UPPER_SNAKE_CASE for true constants: `API_TIMEOUT`, `MAX_RETRIES`
```

---

Create this file? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Created `agent-os/standards/global/naming-conventions.md`. Updating the index:


Index updated.

---

**Standards added**

- `javascript/state-management.md` — React built-ins, no extra state libraries
- `javascript/error-handling.md` — Toasts for API errors, error boundaries
- `javascript/routing.md` — React Router, lazy loading
- `global/naming-conventions.md` — File, component, and variable naming

---

**Total standards: 9**

- api: axios-layer  
- global: entry-setup, naming-conventions, project-structure  
- javascript: error-handling, react-components, routing, state-management  
- testing: testing-library  

Continue with more areas, or stop here?

---

**User**

are there any important areas left or only minor things? I want to prepare only major standards

---

**Cursor**

Here’s what’s already covered and what’s left:

---

**Already covered (major areas)**  
Project structure, API layer, React components, testing, entry setup, state management, error handling, routing, naming.

---

**Potentially major, depending on the app**

1. **Forms** — Validation, controlled inputs, submission, loading/error states. Worth a dedicated standard if the app will have many forms (e.g. order import, data entry).

2. **Auth** — Login, sessions, protected routes. Only relevant if you plan to add auth.

3. **Accessibility** — Semantic HTML, ARIA, keyboard navigation, focus. Matters for production; could be folded into component standards or kept as a separate doc.

---

**Lower priority**

- Env/config (`.env`, `REACT_APP_*`) — operational detail.  
- CSS conventions (BEM, naming) — can live in react-components.  
- Data fetching (e.g. custom hooks) — can live in axios/state standards.

---

**Conclusion:** The 9 standards you have cover the main areas. Add **forms** only if forms will be central; **auth** only if you plan to add it. Accessibility can be a short checklist in the component standard rather than its own file.

---

**User**

let's go with forms and auth

---

**Cursor**

**Standard 10: Forms**

Two clarifications before drafting:

1. Preferred validation style: client-only, server-only, or both? If both, who owns which rules?
2. How should validation errors be shown: inline under fields, at form level, or both?

---

**User**

1. Use your knowledge about the commonly accepted best practices for this topic and derive my standards from that.
2. Use your knowledge about the commonly accepted best practices for this topic and derive my standards from that.

---

**Cursor**

**Draft for `javascript/forms.md`**

```markdown
# Forms

Use controlled components. Validate on client for UX and on server as source of truth.

## Validation

- **Client:** Format, required fields, length; give immediate feedback
- **Server:** Business rules, uniqueness, security; treat as authoritative
- Validate on blur and on submit; avoid validating on every keystroke for typing-heavy fields

## Error display

- Inline under each field for field-specific errors
- Optional form-level summary for general errors (e.g. "Please fix the errors below")
- Associate errors with inputs via `aria-describedby` or `id` for accessibility

## Rules

- Controlled inputs: `value` + `onChange`; single source of truth in state
- Use `label` + `htmlFor`; avoid placeholder-only labels
- Disable submit while submitting; show loading state to avoid double submit
```

---

Create this file? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Created `agent-os/standards/javascript/forms.md`.

---

**Standard 11: Auth**

Draft based on common React auth practices:

---

**Draft for `javascript/auth.md`**

```markdown
# Auth

Use Context for auth state. Protect routes. Send tokens via axios interceptors.

## Auth context

- Store `user` and `token` (or `isAuthenticated`)
- Provide login/logout; expose via `useAuth()`
- Keep token in memory or httpOnly cookie; avoid localStorage for tokens when possible (XSS risk)

## Protected routes

- Wrap routes that require auth; redirect to login if unauthenticated
- Use a `ProtectedRoute` component or wrapper that checks `useAuth()`

## API

- Attach token in axios interceptor: `Authorization: Bearer <token>`
- On 401: clear auth state, redirect to login
- Handle token refresh if the backend supports it

## Rules

- Login page outside protected area
- Persist session per backend (JWT in memory, or session cookie)
- Logout clears client state and invalidates server session when possible
```

---

Create this file? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Created `agent-os/standards/javascript/auth.md` and updated the index.

---

**Standards added**

- `javascript/forms.md` — Controlled inputs, client/server validation, inline errors  
- `javascript/auth.md` — Auth context, protected routes, token interceptor  

---

**Total standards: 11**

- api: axios-layer  
- global: entry-setup, naming-conventions, project-structure  
- javascript: auth, error-handling, forms, react-components, routing, state-management  
- testing: testing-library

---

**User**

/index-standards

---

**Cursor**

**Index status**

- 11 standards files found
- 11 index entries
- No new files to add
- No stale entries to remove

**Summary**

```
Index checked:
  ✓ 11 entries match standards files
  ✓ No changes needed

Total: 11 standards indexed
```

---

**User**

/inject-standards

---

**Cursor**

Injecting all 11 standards for simple-picker:

---

**--- Standard: api/axios-layer ---**

# API Layer (axios)

Use axios for HTTP. Centralize in `src/services/`. Expect envelope responses.

## Response Envelope

```json
{ "success": true, "data": { ... } }
{ "success": false, "error": { "code": "...", "message": "..." } }
```

- Check `success` first; read `data` or `error` accordingly
- Error responses must include both `code` and `message`

## Configuration

Base URL in config: `src/config/api.js`

```js
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api'
```

Create configured axios instance in `src/services/api.js`:

```js
import axios from 'axios'
import { API_BASE_URL } from '../config/api'

const api = axios.create({ baseURL: API_BASE_URL })
export default api
```

## Rules

- All API calls use `api` from `services/api.js`; no direct axios elsewhere
- One service per domain: `services/orders.js`, `services/auth.js`
- Use interceptors for auth tokens, request/response transforms

**--- End Standard ---**

---

**--- Standard: global/entry-setup ---**

# Entry and App Setup

Keep `index.js` minimal. Use `App.js` as root component.

## index.js

- Create root with `ReactDOM.createRoot`
- Wrap in `React.StrictMode`
- Render `App`; no routing or providers here
- Import global styles (`index.css`)

## App.js

- Root layout; hosts providers (Router, theme) when added
- Renders top-level structure or route outlet

## Rules

- Add Router in `App.js` when needed, not in `index.js`
- Providers wrap children in `App.js`
- Keep `index.js` under ~15 lines

**--- End Standard ---**

---

**--- Standard: global/naming-conventions ---**

# Naming Conventions

## Files

- Components: `PascalCase.js` (e.g. `OrderList.js`, `Button.js`)
- Utilities, hooks: `camelCase.js` (e.g. `formatDate.js`, `useOrders.js`)
- Constants: `camelCase.js` or `CONSTANTS.js` for all-caps exports

## Components

- PascalCase: `function OrderCard() { }`
- Props: camelCase

## Variables and functions

- camelCase: `orderList`, `fetchOrders`, `isLoading`

## Constants

- UPPER_SNAKE_CASE for true constants: `API_TIMEOUT`, `MAX_RETRIES`

**--- End Standard ---**

---

**--- Standard: global/project-structure ---**

# Project Structure

Organize `src/` by type as the app grows.

## Folders

- `src/components/` — Reusable UI components
- `src/pages/` — Route-level screens
- `src/services/` — API calls, axios modules, external integrations
- `src/hooks/` — Custom React hooks
- `src/utils/` — Pure helpers, no side effects

## Rules

- One component per file; filename matches component (e.g. `Button.js`, `OrderList.js`)
- Group related components in subfolders when needed: `components/order/OrderCard.js`
- Keep `App.js` at root; use `pages/` for route-level screens
- Shared constants: `utils/constants.js` or `constants/` folder

**--- End Standard ---**

---

**--- Standard: javascript/auth ---**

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

**--- End Standard ---**

---

**--- Standard: javascript/error-handling ---**

# Error Handling

Surface API errors via toasts. Use error boundaries for render crashes.

## API Errors

- Catch in service layer; surface to callers
- Show user-facing messages with toasts
- Map envelope `error.code` / `error.message` to toast text
- Log full error client-side; never expose stack traces to users

## Error Boundaries

- Wrap route-level or critical sections
- On error: render fallback UI (retry, generic message)
- Note: Error boundaries must be class components (React limitation)

## Rules

- Always handle API errors; no unhandled rejections
- Toasts for transient feedback; inline messages for form validation

**--- End Standard ---**

---

**--- Standard: javascript/forms ---**

# Forms

Controlled components. Client-side validation for UX; server-side as source of truth.

## Validation

- **Client:** Format, required fields, length; immediate feedback
- **Server:** Business rules, uniqueness, security; authoritative
- Validate on blur and submit; avoid validating on every keystroke for long inputs

## Error display

- Inline under each field for field-specific errors
- Optional form-level summary for general errors
- Use `aria-describedby` or `id` to associate errors with inputs

## Rules

- Controlled inputs: `value` + `onChange`; single source of truth in state
- Use `label` + `htmlFor`; never rely on placeholder alone for labels
- Disable submit while submitting; show loading state to prevent double submit

**--- End Standard ---**

---

**--- Standard: javascript/react-components ---**

# React Components

Function components only. Colocate each component with its CSS file.

## Rules

- Function components only; no class components
- Default export for component; named exports for subcomponents if needed
- File naming: `ComponentName.js` + `ComponentName.css`
- Colocate: `Button.js` and `Button.css` in same folder

## Structure

```jsx
import './Button.css'

function Button({ label, onClick }) {
  return <button className="Button" onClick={onClick}>{label}</button>
}

export default Button
```

## Props

- Destructure props in signature
- Use default values for optional: `function Card({ title = '' })`

## CSS

- One `.css` per component; import in component file
- Scoping class matching component name (e.g. `.Button`) to avoid collisions

**--- End Standard ---**

---

**--- Standard: javascript/routing ---**

# Routing

Use React Router when the app has multiple screens. Configure in `App.js`.

## Rules

- Define routes in `App.js` or a `Routes.js` component
- One route per page; page components live in `src/pages/`
- Use `Navigate` for redirects; `Link` / `useNavigate` for navigation
- Lazy load heavy pages: `lazy(() => import('./pages/OrderListPage'))` with `Suspense`

**--- End Standard ---**

---

**--- Standard: javascript/state-management ---**

# State Management

Use React built-ins only. No extra state libraries unless clearly needed.

## When to use what

- **useState** — Local UI state (open/closed, input value)
- **useReducer** — Complex local state or when next state depends on previous
- **Context** — Shared state across distant components (theme, auth)
- **Lifting state** — Shared state between siblings; keep as low as possible

## Rules

- Start local; lift only when multiple components need the same state
- Add Context when prop drilling hurts (3+ levels); keep scoped and small
- Split Context by concern: AuthContext, ThemeContext
- No Redux/Zustand until built-ins are clearly insufficient

**--- End Standard ---**

---

**--- Standard: testing/testing-library ---**

# Testing (Testing Library)

Test behavior from the user's perspective. Use semantic queries; avoid implementation details.

## Query Priority

1. `getByRole` 2. `getByLabelText` 3. `getByPlaceholderText` 4. `getByText` 5. `getByDisplayValue` 6. `getByAltText` 7. `getByTitle` 8. `getByTestId` (last resort)

Use `screen`: `screen.getByRole('button', { name: /submit/i })`

## Interactions

- Use `userEvent` over `fireEvent`
- `await userEvent.click(element)`; `userEvent.type()` for typing

## Rules

- Test behavior, not implementation; avoid asserting internal state
- One test file per component: `ComponentName.test.js` colocated
- Async: use `findBy*` or `waitFor`, not `getBy*` + manual waits

**--- End Standard ---**

---

**Injected 11 standards for simple-picker.**

---

**User**

/discover-standards Make also a tech-stack.md standard, under global, according to the contents of this code base

---

**Cursor**

**Draft for `global/tech-stack.md`**

```markdown
# Tech Stack

## Core

- **React 19** — UI library
- **Create React App (react-scripts)** — Build tooling, dev server, webpack
- **JavaScript** — No TypeScript; `.js` files

## HTTP

- **axios** — API requests

## Styling

- **Plain CSS** — Colocated `.css` files; no Tailwind, CSS-in-JS, or CSS modules

## Testing

- **Jest** — Test runner (via CRA)
- **Testing Library** — react, dom, jest-dom, user-event

## Tooling

- **ESLint** — react-app, react-app/jest
- **web-vitals** — Performance metrics (optional)
```

---

Create this file and add it to the index? (yes / edit: [your changes] / skip)

---

**User**

consider that we want to use a standard PERN stack

---

**Cursor**

**Revised draft for `global/tech-stack.md`**

```markdown
# Tech Stack (PERN)

Standard PERN stack: PostgreSQL, Express, React, Node.js.

## Frontend

- **React 19** — UI library
- **Create React App (react-scripts)** — Build, dev server, webpack
- **JavaScript** — `.js`; no TypeScript
- **axios** — HTTP client
- **Plain CSS** — Colocated `.css`; no Tailwind/CSS-in-JS
- **Jest + Testing Library** — Unit and component tests
- **ESLint** — react-app
- **web-vitals** — Performance metrics (optional)

## Backend

- **Node.js** — Runtime
- **Express** — API server, routes, middleware

## Database

- **PostgreSQL** — Persistent data
- Use a driver (e.g. `pg`) or ORM (e.g. `node-pg-migrate`, `Sequelize`) per project needs

## Layout

- `client/` — React app (CRA)
- `server/` — Express app
- Shared types/constants as needed
```

---

Create this file and add it to the index? (yes / edit: [your changes] / skip)

---

**User**

edit: better use Tailwind CSS v4 for styling and Vite for build tooling in the Frontend section. Explicit the use of TypeScript in the backend section

---

**Cursor**

**Revised draft for `global/tech-stack.md`**

```markdown
# Tech Stack (PERN)

Standard PERN stack: PostgreSQL, Express, React, Node.js.

## Frontend

- **React 19** — UI library
- **Vite** — Build tooling, dev server
- **JavaScript** — `.js`; no TypeScript
- **Tailwind CSS v4** — Styling
- **axios** — HTTP client
- **Jest + Testing Library** — Unit and component tests
- **ESLint** — react-app
- **web-vitals** — Performance metrics (optional)

## Backend

- **Node.js** — Runtime
- **Express** — API server, routes, middleware
- **TypeScript** — Backend is written in TypeScript (`.ts`)

## Database

- **PostgreSQL** — Persistent data
- Use a driver (e.g. `pg`) or ORM (e.g. `node-pg-migrate`, `Sequelize`) per project needs

## Layout

- `client/` — React app (Vite)
- `server/` — Express app (TypeScript)
- Shared types/constants as needed
```

---

Create this file and add it to the index? (yes / edit: [your changes] / skip)

---

**User**

yes

---

**Cursor**

Created `agent-os/standards/global/tech-stack.md` and added it to the index.

---

**User**

review all the standards as a whole and look for inconsistences/incompatibilities

---

**Cursor**

Here are the inconsistencies and suggested fixes:

---

## 1. **Tailwind v4 vs React components CSS**

- **tech-stack**: Tailwind CSS v4
- **react-components**: Separate `.css` files with scoping classes (e.g. `.Button`)

With Tailwind, you normally use utility classes in JSX instead of component-specific CSS files.

**Suggestion**: Update react-components to use Tailwind: utilities in `className`, optional `ComponentName.css` only for local overrides.

---

## 2. **`REACT_APP_` vs Vite**

- **tech-stack**: Vite
- **axios-layer**: `process.env.REACT_APP_API_URL`

Vite expects `VITE_`-prefixed env vars, not `REACT_APP_`.

**Suggestion**: Change axios-layer to `import.meta.env.VITE_API_URL` (or `VITE_API_BASE_URL`).

---

## 3. **Error boundaries vs function components**

- **react-components**: Function components only; no class components
- **error-handling**: Error boundaries must be class components

Error boundaries are an exception in React.

**Suggestion**: Add an explicit exception in react-components: class components allowed only for Error Boundaries.

---

## 4. **Project structure `src/` vs `client/`**

- **tech-stack**: `client/` for the React app
- **project-structure**: Uses `src/` for folders

Project structure should be explicit about where `src/` lives.

**Suggestion**: Clarify that the structure refers to `client/src/` in a PERN layout (e.g. in project-structure or tech-stack).

---

## 5. **Jest vs Vite**

- **tech-stack**: Jest + Testing Library
- Vite projects often use Vitest.

Jest works with Vite but needs extra setup. Not a conflict, but a possible future change.

---

I can draft concrete edits to the standards files for 1–4 if you want to adopt these changes.

---

**User**

yes, propose fixes for all the issues, including 5

---

**Cursor**

Summary of changes:

---

**1. Tailwind vs CSS (react-components)**  
- Switched to Tailwind utilities in `className`  
- Example updated to use Tailwind classes  
- Optional `ComponentName.css` only when custom styles are needed  

**2. Vite env (axios-layer)**  
- `REACT_APP_API_URL` replaced with `import.meta.env.VITE_API_URL`  

**3. Error boundaries (react-components)**  
- Exception added: “Function components only; no class components (exception: Error Boundary — must be class)”  

**4. Project structure (project-structure)**  
- Clarified that in a PERN setup, paths are under `client/src/`  

**5. Vitest (tech-stack, testing-library)**  
- Jest replaced with Vitest in tech-stack  
- Testing standard updated to Vitest + Testing Library  
- Index descriptions adjusted for Vitest and Tailwind  

---

**Files updated**  
- `javascript/react-components.md`  
- `api/axios-layer.md`  
- `global/project-structure.md`  
- `global/tech-stack.md`  
- `testing/testing-library.md`  
- `index.yml`

---

**User**

/index-standards

---

**Cursor**

**Index status**

```
Index checked:
  ✓ 12 entries match standards files
  ✓ No changes needed

Total: 12 standards indexed
```

---

**User**

/inject-standards

---

**Cursor**

Here are the relevant standards:

---

**--- Standard: global/tech-stack ---**

# Tech Stack (PERN)

PostgreSQL, Express, React, Node.js.

**Frontend:** React 19, Vite, JavaScript, Tailwind CSS v4, axios, Vitest + Testing Library, ESLint  
**Backend:** Node.js, Express, TypeScript  
**Database:** PostgreSQL (pg or ORM)  
**Layout:** `client/` (Vite), `server/` (TypeScript)

**--- End Standard ---**

---

**--- Standard: global/project-structure ---**

# Project Structure

Organize `src/` by type; in PERN, paths are under `client/src/`.

**Folders:** `components/`, `pages/`, `services/`, `hooks/`, `utils/`  
**Rules:** One component per file; group in subfolders; `App.js` at root; constants in `utils/` or `constants/`

**--- End Standard ---**

---

**--- Standard: global/entry-setup ---**

# Entry and App Setup

**index.js:** ReactDOM.createRoot, StrictMode, render App, import `index.css`  
**App.js:** Root layout; hosts Router, providers, route outlet  
**Rules:** Router in App.js; keep index.js under ~15 lines

**--- End Standard ---**

---

**--- Standard: global/naming-conventions ---**

# Naming Conventions

**Files:** Components `PascalCase.js`; utils/hooks `camelCase.js`  
**Components:** PascalCase; props camelCase  
**Variables:** camelCase  
**Constants:** UPPER_SNAKE_CASE

**--- End Standard ---**

---

**--- Standard: api/axios-layer ---**

# API Layer (axios)

Centralize in `src/services/`. Envelope responses: `{ success, data }` / `{ success: false, error: { code, message } }`  
**Config:** `import.meta.env.VITE_API_URL` in `src/config/api.js`  
**Rules:** Use `api` from `services/api.js`; one service per domain; interceptors for auth

**--- End Standard ---**

---

**--- Standard: javascript/react-components ---**

# React Components

Function components; Tailwind utilities for styling (exception: Error Boundary = class)  
**Rules:** Default export; `ComponentName.js`; Tailwind in `className`; optional `ComponentName.css` for overrides  
**Props:** Destructure; default values for optional props

**--- End Standard ---**

---

**--- Standard: javascript/auth ---**

# Auth

Context for auth; `ProtectedRoute`; token in axios interceptor  
**Rules:** Token in memory or httpOnly cookie; 401 → clear auth, redirect; `useAuth()` hook

**--- End Standard ---**

---

**--- Standard: javascript/error-handling ---**

# Error Handling

API errors → toasts; render crashes → error boundaries  
**Rules:** Map envelope `error.code`/`error.message` to toast; log server-side; Error Boundary = class component

**--- End Standard ---**

---

**--- Standard: javascript/forms ---**

# Forms

Controlled components; client + server validation  
**Rules:** `value` + `onChange`; `label` + `htmlFor`; inline errors; disable submit while loading

**--- End Standard ---**

---

**--- Standard: javascript/routing ---**

# Routing

React Router in `App.js`; routes in `App.js` or `Routes.js`  
**Rules:** One route per page; `Link` / `useNavigate`; lazy load with `lazy()` + `Suspense`

**--- End Standard ---**

---

**--- Standard: javascript/state-management ---**

# State Management

Use React built-ins only.  
**When:** useState (local) → useReducer (complex local) → lifting state → Context (3+ levels)  
**Rules:** No Redux/Zustand until clearly needed; split Context by concern

**--- End Standard ---**

---

**--- Standard: testing/testing-library ---**

# Testing (Vitest + Testing Library)

**Query order:** getByRole → getByLabelText → getByPlaceholderText → getByText → … → getByTestId (last)  
**Interactions:** Use `userEvent` over `fireEvent`  
**Rules:** Test behavior; `ComponentName.test.js` colocated; use `findBy*` / `waitFor` for async

**--- End Standard ---**

---

**12 standards injected.**

