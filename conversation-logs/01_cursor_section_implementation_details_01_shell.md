# Section implementation details for Shell
_Exported on 2/26/2026 at 19:39:06 GMT+1 from Cursor (2.5.25)_

---

**User**

# Section Implementation Prompt

## Define Section Variables

- **SECTION_NAME** = Shell
- **SECTION_ID** = shell
- **NN** = 01

---

I need you to implement the **SECTION_NAME** section of my application.

## Instructions

Please carefully read and analyze the following files:

1. **@product-plan/product-overview.md** — Product summary for overall context
2. **@product-plan/instructions/incremental/NN-SECTION_ID.md** — Specific instructions for this section

Also review the section assets:
- **@product-plan/sections/SECTION_ID/README.md** — Feature overview and design intent
- **@product-plan/sections/SECTION_ID/tests.md** — UI behavior test specs
- **@product-plan/sections/SECTION_ID/components/** — React components to integrate
- **@product-plan/sections/SECTION_ID/types.ts** — TypeScript interfaces
- **@product-plan/sections/SECTION_ID/sample-data.json** — Test data

## Before You Begin

Review all the provided files, then ask me clarifying questions about:

1. **Integration** — How this section connects to existing features and any APIs already built
2. **Product requirements** — Anything in the specs or user flows that needs clarification
3. **Anything else** — Whatever you need to know before implementing

Lastly, ask me if I have any additional notes for this implementation.

Once I answer your questions, proceed with implementation.


---

**Cursor**


Reading the referenced files to understand the Shell section's requirements and context.



Searching for Shell section files (instruction file uses different paths):



Having reviewed the Shell section and project structure, asking clarifying questions before we create the implementation plan:



Creating the implementation plan:


---

**User**

Implement the plan as specified, it is attached for your reference. Do NOT edit the plan file itself.

To-do's from the plan have already been created. Do not create them again. Mark them as in_progress as you work, starting with the first one. Don't stop until you have completed all the to-dos.

---

**Cursor**


Implementing the Shell Section plan step by step. Checking the todo list and current state:



Implementing the plan: adding dependencies and creating configuration files.



Creating Tailwind and PostCSS configs:



Adding tailwindcss-animate for dropdown animations. Updating `index.css` and `index.html`.



Adding semantic color mappings to the Tailwind config:



Creating lib/utils and UI components.



Creating shell components:



Renaming entry files to TypeScript and wiring up the app:



Checking for remaining references to `App.js` and running the build:



Running tests and marking the final todo complete:



Verifying react-router-dom installation and re-running tests:



Checking whether react-router-dom v7 exports are causing the Jest failure; trying v6 for compatibility.



All tests passed. Verifying the build and checking for linter issues:



Shell section implementation is complete. Summary:

## Shell Section Implementation Summary

### What Was Done

1. **TypeScript support**
   - Added `tsconfig.json` with path aliases
   - Renamed `App.js` → `App.tsx`, `index.js` → `index.tsx`

2. **Dependencies**
   - Radix UI: `@radix-ui/react-dropdown-menu`, `@radix-ui/react-avatar`
   - Styling: `tailwindcss`, `tailwindcss-animate`, `clsx`, `tailwind-merge`
   - Icons: `lucide-react`
   - Routing: `react-router-dom` v6
   - Types: `typescript`, `@types/node`, `@types/react`, `@types/react-dom`

3. **Design system**
   - Tailwind and PostCSS configuration
   - Design tokens (amber, teal, stone) and shadcn semantic colors in `index.css`
   - Google Fonts (Inter, JetBrains Mono) in `index.html`
   - Page title set to "Simple Picker"

4. **Shared utilities and UI**
   - `src/lib/utils.ts` — `cn()` helper
   - `src/components/ui/avatar.tsx` — Radix Avatar
   - `src/components/ui/dropdown-menu.tsx` — Radix Dropdown (Tailwind v3–compatible)

5. **Shell**
   - `src/components/shell/AppShell.tsx` — layout and header
   - `src/components/shell/MainNav.tsx` — app logo linking to `/`
   - `src/components/shell/UserMenu.tsx` — avatar, Language (EN/ES/PT), Password change, Logout

6. **App wiring**
   - `App.tsx` uses `BrowserRouter` and `AppShell`
   - Hardcoded user `{ name: 'Operator' }`, language state, no-op callbacks
   - `MainNav` → `onNavigate(href)` uses `react-router-dom`
   - Placeholder content: “Dashboard” heading

### Done Criteria Met

- Design tokens configured (amber, teal, stone; Inter, JetBrains Mono)
- Shell renders with MainNav and UserMenu
- MainNav links to Dashboard (home `/`)
- User menu shows user info, Language submenu (EN/ES/PT), Password change, Logout
- Responsive layout (mobile-friendly)

### Files Created/Modified

- **Created:** `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`, `src/lib/utils.ts`, `src/components/ui/avatar.tsx`, `src/components/ui/dropdown-menu.tsx`, `src/components/shell/AppShell.tsx`, `src/components/shell/MainNav.tsx`, `src/components/shell/UserMenu.tsx`, `src/components/shell/index.ts`
- **Modified:** `package.json`, `public/index.html`, `src/index.css`, `src/App.tsx`, `src/index.tsx`, `src/App.test.js`
- **Deleted:** `src/App.js`, `src/index.js`

Run `npm start` in the `client` folder to open the app in the browser.

