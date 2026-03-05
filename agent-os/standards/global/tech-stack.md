# Tech Stack (PERN)

Standard PERN stack: PostgreSQL, Express, React, Node.js.

## Frontend (canonical)

- **React 19** — UI library
- **Vite** — Build tooling, dev server
- **JavaScript** — `.js`; no TypeScript
- **Tailwind CSS v4** — Styling
- **axios** — HTTP client
- **Vitest + Testing Library** — Unit and component tests (Vite-native)
- **ESLint** — react-app
- **web-vitals** — Performance metrics (optional)

## Frontend (CRA variant)

- **React 19** — UI library
- **Create React App** — Build, dev server (react-scripts)
- **JavaScript** — `.js`; plain CSS or Tailwind
- **axios** — HTTP client
- **Jest + Testing Library** — Tests (CRA default)
- **web-vitals** — CRA default; optional

## Backend

- **Node.js** — Runtime
- **Express** — API server, routes, middleware
- **TypeScript** (canonical) or **JavaScript** (`.js`) — per project

## Database

- **PostgreSQL** — Persistent data
- Use `pg` driver or ORM (e.g. `node-pg-migrate`, `Sequelize`) per project needs

## Layout

- `client/` — React app (Vite or CRA)
- `server/` — Express app (TypeScript or JavaScript)
- Shared types/constants as needed
