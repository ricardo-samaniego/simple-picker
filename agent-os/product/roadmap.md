# Product Roadmap

## Phase 1: MVP — Completed

Implemented via `product-plan/instructions/incremental/` (01-shell through 05-order-import). Implementation plans in `section-implementation-plans/`, execution logs in `conversation-logs/`.

1. **Shell** ✓ — Design tokens and application shell (MainNav, UserMenu)
2. **Order List** ✓ — Browse and manage orders by status (Pending, In Progress, Served, Cancelled); take/retake/cancel orders
3. **Picking View** ✓ — Active picking flow with barcode validation, line-by-line guidance, location codes, and quantity tracking
4. **Dashboard** ✓ — Navigation cards and warehouse stats (orders pending, completed today, cancelled today, received today)
5. **Order Import** ✓ — Load orders from JSON file (drag-drop or file picker); support bulk import with metadata and lines

## Phase 2: Data Persistence — Completed

Spec: `agent-os/specs/2026-03-03-1430-phase-2-data-persistence/`

1. **PostgreSQL for orders** ✓ — Orders and order_lines tables; Express CRUD API; orderStore replaced with axios
2. **References persistence** ✓ — product_references table; persist on import; merge/upsert via API; referencesStore replaced with API-backed store
3. **Dashboard data** ✓ — Stats computed in DB; backend `GET /api/dashboard/stats`; sample-data fallback removed

## Phase 3: Authentication — Completed

Spec: `agent-os/specs/2026-03-03-phase-3-authentication/`

- **Token auth** — Implement JWT (or session tokens) for authentication. Login returns token; client stores in memory (or httpOnly cookie). Axios interceptor attaches token; on 401, clear auth and redirect to login.
- **Users and profiles in DB** — Create users and credentials tables. Hash and store passwords securely. Persist user data (username, display name, profile).
- **Login screen** — Username + password form. Submit to login endpoint; on success, store token and user, redirect to app. Redirect unauthenticated users to login.
- **Logout** — User menu "Logout" clears token and user, redirects to login.
- **Password change** — Implement "Password change" in user menu: modal/form with current password + new password; API endpoint validates and updates.
- **Profiles** — Two profiles: `operator` and `administrator`. Administrators can add, delete, and edit other users (name, password, profile). Admin-only user management UI/section.
- **Remove hardcoded operator** — Replace `currentOperatorId = "operator"` with authenticated user ID. User menu displays actual logged-in user's name.

## Phase 4: Localization — Completed

Spec: `agent-os/specs/2026-03-03-phase-4-localization/`

1. **Localization bundles** ✓ — JSON files for en, es, pt in `client/src/locales/`; keys per section (nav, common, orderList, dashboard, picking, import, login, userMenu, passwordChange, userManagement, errors)
2. **Real-time language change** ✓ — User menu Language submenu updates language immediately; preference stored in localStorage
3. **App-wide i18n** ✓ — react-i18next; all nav labels, section titles, form labels, messages, and dashboard stats translated
- **Real-time language change** — User menu Language submenu updates language immediately. Store preference in user profile or localStorage; apply to all UI strings.
- **App-wide i18n** — Integrate i18n library (e.g. react-i18next) or custom hook. Translate nav labels, section titles, form labels, messages, and dashboard stats labels across the app.
