# Order import section implementation
_Exported on 2/26/2026 at 21:42:31 GMT+1 from Cursor (2.5.25)_

---

**User**

# Section Implementation Prompt

## Define Section Variables

- **SECTION_NAME** = Order-import
- **SECTION_ID** = order-import
- **NN** = 05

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

I'll read all the relevant files in parallel to understand the section before asking questions.

Now let me check the order-list types to understand the `Order` shape precisely:

I have a thorough understanding of the codebase. Everything is clear enough to build the plan. Let me now ask my questions.

Now I have everything I need. Let me create the plan.

---

**User**

If a referenceId already exists in the locally stored references map, overwrite previous data

---

**Cursor**

The plan already specifies `mergeReferences()` does a merge — I'll make the overwrite behavior explicit.

Got it. `mergeReferences()` will use a simple `Object.assign(REFERENCES, refs)` — existing `referenceId` keys get overwritten with the newly imported data. The plan is updated. Ready to implement whenever you confirm.

---

**User**

ok, run it

---

**Cursor**

Now I'll write the component and types files (the imports in `OrderImport.tsx` use relative paths that already match the target location):

Now I'll create the validation utility. It needs to know about existing order IDs, so it accepts the current orders as a parameter:

Now add `importOrders()` to the order store and `mergeReferences()` to the references store:

Now add `importOrders()` and `getOrderIds()` to the order store:

Now create the page container:

Now replace the placeholder in `App.tsx`:

Now let me check lints on all the files I touched:

All clean. Let me do a final review of `App.tsx` to confirm it looks right:

Everything is in order. Here's a summary of what was implemented:

**Files created:**
- `client/src/sections/order-import/types.ts` — `ImportStatus` type and `OrderImportProps` interface
- `client/src/sections/order-import/components/OrderImport.tsx` — the provided UI component (drop zone, Import button, success/error messages)
- `client/src/sections/order-import/validateImportJson.ts` — pure validation function covering all rules: structure, required fields, referenceId coverage, duplicate order ID detection
- `client/src/sections/order-import/OrderImportPage.tsx` — stateful container managing the full import state machine
- `client/src/sections/order-import/index.ts` — barrel export

**Files modified:**
- `client/src/sections/order-list/orderStore.ts` — added `getOrderIds()` and `importOrders()`
- `client/src/stores/referencesStore.ts` — added `mergeReferences()` (overwrites existing keys)
- `client/src/App.tsx` — replaced `OrderImportPlaceholder` with `<OrderImportPage />`

The three user flows are fully wired: successful import navigates to `/order-list`; failed import shows the error and stays on the view; clearing the file resets the drop zone. Duplicate order IDs in the file or against the store are caught and reported before any data is persisted.

