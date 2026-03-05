# Phase 4: Localization — Plan

See parent plan for full task breakdown. This folder contains the spec documentation.

## Summary

- **Translation bundles** — JSON files for en, es, pt; keys grouped by section (nav, common, orderList, picking, dashboard, login, userMenu, errors, etc.)
- **i18n integration** — react-i18next; I18nextProvider at app root; useTranslation hook in components
- **Language persistence** — localStorage key `simple-picker-locale`; load on init, save on change
- **Real-time switch** — User menu Language submenu already exists; wire onLanguageChange to i18n.changeLanguage(); preference applies immediately across app
- **Translate all UI** — Nav labels, section titles, form labels, buttons, messages, dashboard stats labels, error toasts

## Decisions

| Area | Decision |
|------|----------|
| i18n library | react-i18next — namespaces, interpolation, fallback |
| Bundle format | JSON per locale; keys namespaced by feature |
| Storage | localStorage (`simple-picker-locale`); no DB column in Phase 4 |
| Fallback locale | en (English) |
| Date/number | Intl APIs with locale from i18n.language |

## Tasks

1. **Add react-i18next** — Install i18next, react-i18next; configure I18nextProvider in App.tsx with en fallback, backend (JSON), lng from localStorage.
2. **Create translation bundles** — `client/src/locales/en.json`, `es.json`, `pt.json`. Structure: nav, common, orderList, picking, dashboard, login, userMenu, errors, import. Extract all user-facing strings from components.
3. **Wire Language submenu** — Replace App language useState with i18n.changeLanguage(); persist to localStorage on change; load initial language from localStorage or browser.
4. **Translate MainNav** — App name, any nav labels; use useTranslation.
5. **Translate Dashboard** — Nav card titles and descriptions; stats labels.
6. **Translate Order List** — Tab labels (Pending, In Progress, Served, Cancelled); buttons; empty/loading states; confirmation dialogs.
7. **Translate Picking View** — Section title, scan prompts, barcode input label; toast messages.
8. **Translate Order Import** — Titles, descriptions, file drop text; validation error messages.
9. **Translate Login** — Form labels, button, error messages.
10. **Translate UserMenu** — Menu item labels (Language, Password change, Manage users, Logout); profile labels (Administrator, Operator).
11. **Translate modals** — PasswordChangeModal, UserManagementModal; form labels, buttons, validation messages.
12. **Translate services errors** — Services throw Error with key or message; components catch and pass to t() for display. Or: keep service errors in English, translate at UI boundary where toast/display happens.
13. **Date formatting** — Pass i18n.language to toLocaleDateString where used (OrderListRow, etc.).
