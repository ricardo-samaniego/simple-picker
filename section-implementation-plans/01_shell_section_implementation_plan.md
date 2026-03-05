---
name: Shell Section Implementation
overview: "Set up design tokens and application shell (MainNav, UserMenu) in the simple-picker client: add TypeScript, Tailwind, Radix UI dependencies, copy and adapt shell components, and render a placeholder content area."
todos: []
isProject: false
---

# Shell Section Implementation Plan

## Current State

- **Client**: Create React App with vanilla JavaScript at `client/`
- **No Tailwind, Radix UI, or design system** — only base React
- **Shell assets** live in `product-plan/shell/components/` (AppShell, MainNav, UserMenu)
- **Dependencies**: Shell needs `lib/utils`, `components/ui/dropdown-menu`, `components/ui/avatar`, `lucide-react`, Tailwind classes

## Architecture

```mermaid
flowchart TB
    subgraph client [client/src]
        App[App.tsx]
        AppShell[AppShell.tsx]
        MainNav[MainNav.tsx]
        UserMenu[UserMenu.tsx]
        Placeholder[DashboardPlaceholder.tsx]
    end
    App --> AppShell
    AppShell --> MainNav
    AppShell --> UserMenu
    AppShell --> Placeholder
    MainNav --> utils[lib/utils]
    UserMenu --> dropdown[ui/dropdown-menu]
    UserMenu --> avatar[ui/avatar]
    UserMenu --> utils
```



---

## Implementation Steps

### 1. Add TypeScript Support to CRA

- Add `typescript` and `@types/node`, `@types/react`, `@types/react-dom` to `client`
- Create `tsconfig.json` (CRA supports TS out of the box; add if missing)
- Rename `App.js` → `App.tsx`, `index.js` → `index.tsx`; update `index.css` import path if needed

### 2. Install Dependencies

Add to `client/package.json`:

- `tailwindcss`, `postcss`, `autoprefixer`
- `@radix-ui/react-dropdown-menu`, `@radix-ui/react-avatar`
- `lucide-react`, `clsx`, `tailwind-merge`

### 3. Configure Tailwind and PostCSS

- Create `client/tailwind.config.js` with content paths `["./src/**/*.{js,jsx,ts,tsx}"]` and extend theme with amber, teal, stone (design tokens from [product-plan/design-system/tailwind-colors.md](simple-picker/product-plan/design-system/tailwind-colors.md))
- Create `client/postcss.config.js` with `tailwindcss` and `autoprefixer`
- Create `client/src/index.css` with Tailwind directives and a minimal base layer mapping shadcn semantic tokens (`--background`, `--foreground`, `--muted-foreground`, `--accent`, `--popover`, `--border`, `--destructive`) to stone/amber/teal

### 4. Add Design Tokens and Fonts

- Import design tokens from [product-plan/design-system/tokens.css](simple-picker/product-plan/design-system/tokens.css) (or merge into `index.css`)
- Add Google Fonts (Inter, JetBrains Mono) to [client/public/index.html](simple-picker/client/public/index.html) per [product-plan/design-system/fonts.md](simple-picker/product-plan/design-system/fonts.md)

### 5. Copy Shared Utilities and UI Primitives

- Copy [product-plan/lib/utils.ts](simple-picker/product-plan/lib/utils.ts) → `client/src/lib/utils.ts`
- Copy `product-plan/components/ui/dropdown-menu.tsx` → `client/src/components/ui/dropdown-menu.tsx`
- Copy `product-plan/components/ui/avatar.tsx` → `client/src/components/ui/avatar.tsx`
- Update imports in these files to use `@/lib/utils` or `src/lib/utils` (and corresponding UI paths) based on how we structure `client/src`

### 6. Copy and Adapt Shell Components

Copy from `product-plan/shell/components/` to `client/src/components/shell/`:

- **AppShell.tsx** — Adjust imports from `../../lib/utils` and `../../components/ui/` to match client structure (e.g. `@/lib/utils`, `@/components/ui/` or relative `../../lib/utils`, `../ui/`)
- **MainNav.tsx** — Same import adjustments; `cn` from `@/lib/utils`
- **UserMenu.tsx** — Same import adjustments; dropdown-menu and avatar from `@/components/ui/`

Export from `client/src/components/shell/index.ts` for clean imports.

### 7. Add Routing (Optional but Recommended)

- Install `react-router-dom`
- Wrap App in `BrowserRouter`; use `Routes` and `Route` with path `/` for the placeholder
- Wire `onNavigate` in AppShell to `navigate('/')` so MainNav logo click works (for future Dashboard at `/`)

### 8. Wire Up App with Shell and Placeholder

- Update `App.tsx` to:
  - Wrap content in `AppShell` with props: `user={{ name: 'Operator' }}`, `language={language}` (use `useState<'en'|'es'|'pt'>('en')`), and no-op callbacks `onLanguageChange`, `onPasswordChange`, `onLogout`
  - Pass `onNavigate` that calls `navigate(href)` if using react-router
  - Render a `main` content area with a simple placeholder: e.g. "Dashboard" heading and short description
- Set page title in `index.html` to "Simple Picker"

### 9. Path Aliases (Recommended)

Add `"baseUrl": ".", "paths": { "@/*": ["src/*"] }` to `tsconfig.json` for cleaner imports like `@/lib/utils`, `@/components/ui/dropdown-menu`.

---

## File Summary


| Action | Path                                            |
| ------ | ----------------------------------------------- |
| Create | `client/tsconfig.json` (or extend CRA default)  |
| Create | `client/tailwind.config.js`                     |
| Create | `client/postcss.config.js`                      |
| Create | `client/src/lib/utils.ts`                       |
| Create | `client/src/components/ui/dropdown-menu.tsx`    |
| Create | `client/src/components/ui/avatar.tsx`           |
| Create | `client/src/components/shell/AppShell.tsx`      |
| Create | `client/src/components/shell/MainNav.tsx`       |
| Create | `client/src/components/shell/UserMenu.tsx`      |
| Create | `client/src/components/shell/index.ts`          |
| Modify | `client/package.json` (deps)                    |
| Modify | `client/public/index.html` (fonts, title)       |
| Modify | `client/src/index.css` (Tailwind + base tokens) |
| Modify | `client/src/App.js` → `App.tsx`                 |
| Modify | `client/src/index.js` → `index.tsx`             |


---

## Done Criteria (from 01-shell.md)

- Design tokens configured (amber, teal, stone; Inter, JetBrains Mono)
- Shell renders with MainNav and UserMenu
- MainNav links to Dashboard (home `/`)
- User menu shows user info, Language submenu (EN/ES/PT), Password change, Logout
- Responsive on mobile (touch-friendly for PDAs/smartphones)

