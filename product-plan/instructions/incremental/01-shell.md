# Milestone 1: Shell

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Design system tokens (colors, typography)
- Sample data showing the shape of data components expect
- Test specs focused on user-facing behavior

**Your job:**
- Integrate these components into your application
- Wire up callback props to your routing and business logic
- Replace sample data with real data from your backend
- Implement loading, error, and empty states

The components are props-based — they accept data and fire callbacks. How you architect the backend, data layer, and business logic is up to you.

---

## Goal

Set up the design tokens and application shell — the persistent chrome that wraps all sections.

## What to Implement

### 1. Design Tokens

Configure your styling system with these tokens:

- See `product-plan/design-system/tokens.css` for CSS custom properties
- See `product-plan/design-system/tailwind-colors.md` for Tailwind configuration
- See `product-plan/design-system/fonts.md` for Google Fonts setup (Inter, JetBrains Mono)

### 2. Application Shell

Copy the shell components from `product-plan/shell/components/` to your project:

- `AppShell.tsx` — Main layout wrapper
- `MainNav.tsx` — App title/logo linking to Dashboard
- `UserMenu.tsx` — User menu with avatar (Language, Password change, Logout)

**Dependencies:** Shell components use shared `lib/utils.ts` and UI primitives in `components/ui/` (dropdown-menu, avatar). Copy these from `product-plan/lib/` and `product-plan/components/ui/` as needed.

**Wire Up Navigation:**

- MainNav links to Dashboard (home href `/`)
- Content area displays the current section

**User Menu:**

The user menu expects:
- User name
- Avatar URL (optional)
- Language (en | es | pt)
- Callbacks: onLanguageChange, onPasswordChange, onLogout

## Files to Reference

- `product-plan/design-system/` — Design tokens
- `product-plan/shell/README.md` — Shell design intent
- `product-plan/shell/components/` — Shell React components

## Done When

- [ ] Design tokens are configured (amber, teal, stone; Inter, JetBrains Mono)
- [ ] Shell renders with MainNav and UserMenu
- [ ] MainNav links to Dashboard (home)
- [ ] User menu shows user info, Language submenu (EN/ES/PT), Password change, Logout
- [ ] Responsive on mobile (touch-friendly for PDAs/smartphones)
