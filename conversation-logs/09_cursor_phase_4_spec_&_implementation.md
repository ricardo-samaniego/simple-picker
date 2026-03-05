# Simple-picker phase 4 specifications
_Exported on 3/3/2026 at 19:49:14 GMT+1 from Cursor (2.5.26)_

---

**User**

/shape-spec let's shape the specifications for simple-picker phase 4

---

**Cursor**


Reading the shape-spec command, the roadmap, and the Phase 3 spec structure.



Checking existing language/i18n code and Phase 3 spec files.



Creating the Phase 4 (Localization) spec structure from the roadmap and Phase 3 template.



Creating the Phase 4 Localization spec structure:



Phase 4 (Localization) specs are shaped and stored in `agent-os/specs/2026-03-03-phase-4-localization/`.

## Phase 4: Localization — Spec Summary

### Scope

Add localization with **en / es / pt** using **react-i18next**, translation bundles, and real-time language switching from the User menu.

### Decisions

| Area | Decision |
|------|----------|
| **i18n library** | react-i18next |
| **Storage** | `localStorage` (`simple-picker-locale`); no DB in Phase 4 |
| **Bundle format** | JSON per locale, keys grouped by feature |
| **Fallback** | English (en) |

### Files Created

```
agent-os/specs/2026-03-03-phase-4-localization/
├── plan.md           # 13 implementation tasks
├── shape.md          # Shaping notes, scope, decisions
├── standards.md      # project-structure, tech-stack
├── references.md     # Files to touch + new files
└── visuals/          # (empty, no mockups)
```

### Implementation Tasks (13)

1. Add react-i18next and configure provider
2. Create `en.json`, `es.json`, `pt.json` bundles
3. Wire Language submenu to `i18n.changeLanguage` + localStorage
4. Translate MainNav
5. Translate Dashboard
6. Translate Order List
7. Translate Picking View
8. Translate Order Import
9. Translate Login
10. Translate UserMenu
11. Translate modals (PasswordChange, UserManagement)
12. Translate error messages at UI boundary
13. Pass locale to date formatting (`Intl`)

The roadmap now links to this spec. You can start implementation by following Task 1 in the plan.

---

**User**

perfect. Go for it

---

**Cursor**


Creating the i18n config and translation bundles:



Adding the "Not a valid JSON file" translation and fixing the OrderImportPage JSON parse error:



Updating the roadmap and README.



Phase 4: Localization is implemented. Summary:

## Phase 4 Implementation Complete

### What was done

1. **react-i18next**
   - Installed `i18next` and `react-i18next`
   - Added `client/src/i18n.ts` with config, `localStorage` persistence (`simple-picker-locale`), and `en`/`es`/`pt` resources
   - Imported i18n in `index.tsx` before the app

2. **Translation bundles**
   - `client/src/locales/en.json`, `es.json`, `pt.json` with keys for:
     - nav, common, orderList, dashboard, picking, errors, import, login, userMenu, passwordChange, userManagement

3. **Language submenu**
   - Language submenu in `UserMenu` calls `i18n.changeLanguage()` and persists the choice in `localStorage`
   - Removed `language` / `onLanguageChange` props from `AppShell` and `App`

4. **Translated UI**
   - Shell: MainNav, UserMenu
   - Dashboard: title, subtitle, nav cards, stats labels
   - Order List: tabs, buttons, empty states, confirmation dialogs, date formatting
   - Picking View: scan prompts, toast errors, back button, order-complete dialog
   - Order Import: title, drag-drop text, import button, success/error messages
   - Login: form labels, buttons, errors
   - Modals: PasswordChangeModal, UserManagementModal

### How to test

1. Run the client: `cd client && npm start`
2. Open the user menu (avatar) in the top-right
3. Choose **Language → Español** or **Português**
4. Confirm all visible strings switch immediately
5. Reload; the language choice persists from `localStorage`

