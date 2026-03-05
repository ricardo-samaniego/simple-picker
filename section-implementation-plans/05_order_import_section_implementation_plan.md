---
name: Order Import Section
overview: Implement the Order Import section (Milestone 5) by wiring the provided `OrderImport` component into a new `OrderImportPage` container, adding JSON validation logic, a store import function, and replacing the placeholder route in `App.tsx`.
todos:
  - id: copy-assets
    content: Copy OrderImport.tsx component and types.ts from product-plan into client/src/sections/order-import/
    status: completed
  - id: validation
    content: Create validateImportJson.ts with full validation rules (structure, required fields, referenceId coverage, duplicate ID check against store)
    status: completed
  - id: store-import
    content: Add importOrders() to orderStore.ts and mergeReferences() to referencesStore.ts
    status: completed
  - id: page
    content: Create OrderImportPage.tsx container wiring all callbacks and the import status state machine
    status: completed
  - id: barrel
    content: Create index.ts barrel export for order-import section
    status: completed
  - id: route
    content: Replace OrderImportPlaceholder in App.tsx with OrderImportPage
    status: completed
isProject: false
---

# Order Import Section Implementation

## Architecture

```mermaid
flowchart TD
    App["App.tsx\n/order-import route"] --> Page
    Page["OrderImportPage.tsx\n(new container)"] --> Component["OrderImport.tsx\n(provided UI — copy as-is)"]
    Page --> Validator["validateImportJson()\n(new utility)"]
    Page --> Store["orderStore.ts\nimportOrders() — new fn"]
    Store --> RefsStore["referencesStore.ts\nmergeReferences() — new fn"]
    Page --> Router["useNavigate()\n→ /order-list on success"]
```



## Files to Create / Modify

- **Copy** `product-plan/sections/order-import/components/OrderImport.tsx` → `client/src/sections/order-import/components/OrderImport.tsx`
- **Copy** `product-plan/sections/order-import/types.ts` → `client/src/sections/order-import/types.ts`
- **Create** `client/src/sections/order-import/validateImportJson.ts` — pure validation function
- **Create** `client/src/sections/order-import/OrderImportPage.tsx` — stateful container
- **Create** `client/src/sections/order-import/index.ts` — barrel export
- **Modify** `client/src/sections/order-list/orderStore.ts` — add `importOrders()`
- **Modify** `client/src/stores/referencesStore.ts` — add `mergeReferences()`
- **Modify** `client/src/App.tsx` — replace `OrderImportPlaceholder` with `OrderImportPage`

## Key Implementation Details

### Validation (`validateImportJson.ts`)

- Input: parsed JSON (unknown)
- Rules (any failure = full error, no import):
  - `orders` must be a non-empty array; each order: `id`, `client`, `priority`, `comments`, `pickingType`, `lines` (non-empty array)
  - Each line: `referenceId`, `quantity`, `locationCode`
  - `references` must be present; every `referenceId` across all lines must have a matching entry; each entry needs `id` and `description`
  - **Duplicate IDs**: if any order `id` already exists in the store, reject with an error listing the duplicates
- Returns `{ ok: true, orders, references }` or `{ ok: false, error: string }`

### Store additions

- `importOrders(newOrders: Order[])` in `orderStore.ts`: appends to the `orders` array, calls `saveOrders()` + `notify()`
- `mergeReferences(refs: Record<string, Reference>)` in `referencesStore.ts`: merges into the in-memory `REFERENCES` map using `Object.assign` — if a `referenceId` already exists, the imported data overwrites the previous entry

### Import expansion (applied before persisting)

- `receptionDate`: current ISO timestamp
- `state`: `"Pending"`
- `reservedByOperatorId`: `null`
- Lines: `quantityPicked` defaults to `0`; references: `imageUrl` defaults to `""`

### `OrderImportPage.tsx` state machine

- Local state: `status: ImportStatus`, `selectedFile: File | null`, `selectedFileName`, `successMessage`, `errorMessage`
- `onFileSelect`: set file + `status = fileSelected`
- `onFileClear`: clear file + `status = idle`
- `onImport`: set `status = importing` → read file → parse JSON → validate → on success call `importOrders()` + `mergeReferences()` + set `status = success` + message; on failure set `status = error` + error string
- `onSuccessAcknowledge`: `navigate('/order-list')`
- `onErrorDismiss`: `status = idle`, clear file

