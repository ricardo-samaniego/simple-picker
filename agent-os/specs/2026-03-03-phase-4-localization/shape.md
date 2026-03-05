# Phase 4: Localization — Shaping Notes

## Scope

Add full localization to Simple Picker: translation bundles for English, Spanish, and Portuguese; real-time language switching from the User menu; and app-wide translation of nav labels, section titles, form labels, messages, and dashboard stats. The Language submenu already exists in UserMenu; this phase wires it to actual translations and persists the preference.

## Decisions

- **i18n approach** — Use react-i18next (standard React i18n library) or lightweight custom hook + JSON bundles. Recommendation: react-i18next — mature, namespaced keys, interpolation, and easy to extend.
- **Storage** — Store language preference in localStorage (for guests) and optionally in user profile (Phase 3 users table can add `preferred_locale` later; out of scope for MVP localization).
- **Bundles** — JSON files per locale: `en.json`, `es.json`, `pt.json`. Keys grouped by section/feature: `nav`, `common`, `orderList`, `picking`, `dashboard`, `login`, `userMenu`, `errors`, etc.
- **Fallback** — English (en) as default/fallback if key or locale missing.
- **Date/number formatting** — Use browser `Intl` APIs; pass locale from i18n. Order dates and quantities already use `toLocaleDateString`; ensure locale flows through.

## Context

- **Visuals:** None — standard i18n; UI layout unchanged.
- **References:** UserMenu.tsx (already has language + onLanguageChange), App.tsx (useState for language), MainNav, DashboardPage (nav cards), OrderListPage, PickingPage, LoginPage, PasswordChangeModal, UserManagementModal, services (error messages), validateImportJson.
- **Product alignment:** Phase 4 of roadmap (simple-picker/agent-os/product/roadmap.md).

## Scope Out (Not Phase 4)

- Server-side locale (API error messages stay in English for now).
- User profile `preferred_locale` — localStorage only for Phase 4.
- RTL or alternate date formats per locale — use browser defaults.

## Standards Applied

- global/project-structure — i18n files under `client/src/locales/` or similar
- global/tech-stack — React, existing CRA setup; add react-i18next
- javascript/react-components — Components receive translated strings via hook, not direct imports
