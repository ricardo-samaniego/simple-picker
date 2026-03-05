# Agent OS product plan command
_Exported on 3/3/2026 at 13:08:59 GMT+1 from Cursor (2.5.26)_

---

**User**

execute simple-picker/.claude/commands/agent-os/plan-product.md command

---

**Cursor**


Checking for existing product documentation.



No existing product docs were found. We’ll create the foundational product documentation step by step.

---

**Defining the product mission**

**What problem does this product solve?**

Describe the core problem or pain point you’re addressing.

---

**User**

this is an ongoing project. find product information in product-plan/README.md

---

**Cursor**


Creating product docs in `agent-os/product/` from `product-plan/` and the codebase.



Product documentation has been created from `product-plan/` and the codebase:

✓ **Product documentation created**

  - `agent-os/product/mission.md` — Problem, target users, and solution
  - `agent-os/product/roadmap.md` — Phase 1 (MVP) milestones and Phase 2 placeholder
  - `agent-os/product/tech-stack.md` — Frontend (React 19, CRA, TypeScript, Tailwind, Radix), backend (Express), database (PostgreSQL)

Content was taken from:
- `product-plan/product-overview.md` for mission and roadmap
- `client/package.json`, `server/package.json`, and `agent-os/standards/global/tech-stack.md` for tech stack

Update these files as needed or run plan-product again to change them.

---

**User**

phase 1 (MVP) has already been completed. It has been done by executing all the actions in simple-picker\product-plan\instructions\incremental directory (in order, from shell to order-import). Those instructions generated the implementation plans stored in simple-picker\section-implementation-plans, that were executed. The logs of these executions can be found in simple-picker\conversation-logs. Update the roadmap accordingly

---

**Cursor**


Updated the roadmap to mark Phase 1 (MVP) as completed, add references to `product-plan/instructions/incremental/`, `section-implementation-plans/`, and `conversation-logs/`, and add checkmarks to each finished item.

---

**User**

what shortcuts were taken in the MVP regarding data persistence and auth?

---

**Cursor**


From the implementation plans, conversation logs, and code, these are the MVP shortcuts:

---

## Data persistence shortcuts

| Area | Shortcut | Details |
|------|----------|---------|
| **Orders** | `localStorage` instead of backend | Orders are stored in `simple-picker-orders` in the browser. No server API, no PostgreSQL usage for orders. |
| **References** | In-memory only | `referencesStore.ts` keeps a `REFERENCES` map in memory. `mergeReferences()` updates it during import, but nothing is persisted. On refresh, references revert to the built-in sample set unless re-imported. |
| **Dashboard stats** | Client-side only | Stats come from `orderStore` (localStorage). Empty or legacy orders trigger a fallback to `sample-data.json`. |

---

## Auth shortcuts

| Area | Shortcut | Details |
|------|----------|---------|
| **Operator identity** | Hardcoded | `currentOperatorId` is fixed to `"operator"` in `orderStore.ts`. No login or user selection. |
| **User menu** | Display only | `UserMenu` shows `{ name: 'Operator' }`. "Language", "Password change", and "Logout" are UI placeholders with no logic. |
| **Auth flow** | Not implemented | No auth context, protected routes, or token handling. `agent-os/standards/javascript/auth.md` exists but wasn’t used. |

---

## Summary

- **Persistence**: Orders in `localStorage`; references in memory only; no real backend integration for this MVP.
- **Auth**: Single hardcoded operator; no authentication, authorization, or session management.

---

**User**

plan the phase 2 and add it to the roadmap. It will cover:
- Moving the persistence to a PostgreSQL server.
- Create actual persistence for references.
- Persist and update the data needed for the dashboard.
plan the phase 2 and add it to the roadmap. It will cover:
- Inclusion of a real auth mechanism (token auth).
- User and profile credentials persisted in the database.
- Password change through the user menu.
- Login screen (by username and password).
- Logout from the user menu.
- Two user profiles: operator and Administrator. The second one is a regular operator, but can also add, delete and edit other users data.
- Administrators can change the name, the password and the profile associated to other users.
- Remove the hardcoded "operator".
- Update the name in the usermenu to show the actual user's name once logged in.
plan the phase 3 and add it to the roadmap. It will cover:
- Localization of the app to the three languages shown in the user menu (english, spanish, portugese).
- Change of language in real time through the user menu.
- Localization bundles stored locally.

---

**Cursor**


Phase 2 and Phase 3 are added to the roadmap. Summary:

**Phase 2: Persistence and Auth**

- **2a. Data persistence** — Orders and order lines in PostgreSQL with an Express API, references table with persist/merge on import, dashboard stats derived from the database with `servedAt`/`cancelledAt`, and removal of sample-data fallback.
- **2b. Authentication** — Token auth (JWT/session), users and profiles in the DB with hashed passwords, login screen, logout, password change via user menu, operator and administrator profiles, admin user management, and removal of the hardcoded operator plus dynamic user name in the user menu.

**Phase 3: Localization**

- Local translation bundles for English, Spanish, and Portuguese.
- Real-time language switching from the user menu.
- App-wide i18n for nav labels, section titles, form labels, messages, and dashboard stats.

---

**User**

convert phase 3 into phase 4, phase 2b into phase 3 and phase 2a into phase 2

---

**Cursor**


Phases are updated as follows:

- **Phase 2** — Data Persistence (formerly 2a)
- **Phase 3** — Authentication (formerly 2b)
- **Phase 4** — Localization (formerly Phase 3)

