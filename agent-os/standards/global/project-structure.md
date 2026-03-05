# Project Structure

Organize `src/` by type as the app grows. In PERN layout, paths are under `client/src/`.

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
