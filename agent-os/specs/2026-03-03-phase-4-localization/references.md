# References for Phase 4: Localization

## Files to Modify

### App.tsx

- **Location:** client/src/App.tsx
- **Relevance:** Replace language useState with i18n; wrap in I18nextProvider (or configure at root); wire onLanguageChange to i18n.changeLanguage + localStorage
- **Key patterns:** language, setLanguage, onLanguageChange

### UserMenu.tsx

- **Location:** client/src/components/shell/UserMenu.tsx
- **Relevance:** Translate menu items (Language, Password change, Manage users, Logout); profile labels (Administrator, Operator); language submenu labels (English, Español, Português) — may stay as-is since they are language names
- **Key patterns:** language, onLanguageChange, languageLabels

### AppShell.tsx

- **Location:** client/src/components/shell/AppShell.tsx
- **Relevance:** Pass-through for language/onLanguageChange; no strings to translate unless shell has labels
- **Key patterns:** language, onLanguageChange

### MainNav.tsx

- **Location:** client/src/components/shell/MainNav.tsx
- **Relevance:** App name "Simple Picker" — translate via useTranslation
- **Key patterns:** appName default 'Simple Picker'

### DashboardPage.tsx

- **Location:** client/src/sections/dashboard/DashboardPage.tsx
- **Relevance:** Nav cards: Order List, Order Import; descriptions; stats labels
- **Key patterns:** cards array with title, description; stats labels

### OrderListPage / OrderList

- **Location:** client/src/sections/order-list/
- **Relevance:** Tabs (Pending, In Progress, Served, Cancelled); buttons; empty states; confirmation dialogs
- **Key patterns:** activeTab, button labels, toast messages

### PickingPage / PickingView

- **Location:** client/src/sections/picking-view/
- **Relevance:** Section title, scan prompts, barcode input label; toast error messages
- **Key patterns:** "Scan product" / "Scan location"; toast.error messages

### OrderImportPage / OrderImport

- **Location:** client/src/sections/order-import/
- **Relevance:** Titles, file drop text; validation errors from validateImportJson
- **Key patterns:** setErrorMessage; validateImportJson return error strings

### LoginPage.tsx

- **Location:** client/src/sections/login/LoginPage.tsx
- **Relevance:** Form labels (Username, Password), Sign in button, error messages
- **Key patterns:** "Sign in", "Signing in...", "Login failed"

### PasswordChangeModal.tsx

- **Location:** client/src/components/PasswordChangeModal.tsx
- **Relevance:** Labels, placeholders, buttons; validation messages
- **Key patterns:** "Change password", "Current password", "New password", etc.

### UserManagementModal.tsx

- **Location:** client/src/components/UserManagementModal.tsx
- **Relevance:** Modal title, form labels, buttons; validation and API error messages
- **Key patterns:** "Create user", "Save", "Saving...", error strings

### OrderListRow.tsx

- **Location:** client/src/sections/order-list/components/OrderListRow.tsx
- **Relevance:** toLocaleDateString — pass locale; "Scan product" / "Scan location"
- **Key patterns:** toLocaleDateString(undefined, ...) — use i18n.language

### validateImportJson.ts

- **Location:** client/src/sections/order-import/validateImportJson.ts
- **Relevance:** Error messages returned to UI — either translate keys or keep English and map at UI layer
- **Key patterns:** return { ok: false, error: '...' }

## New Files

- client/src/locales/en.json
- client/src/locales/es.json
- client/src/locales/pt.json
- client/src/i18n.ts (or i18n.js) — i18next config, backend, localStorage plugin
