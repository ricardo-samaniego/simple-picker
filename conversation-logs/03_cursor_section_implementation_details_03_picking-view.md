# Picking-view section implementation
_Exported on 2/26/2026 at 20:38:31 GMT+1 from Cursor (2.5.25)_

---

**User**

# Section Implementation Prompt

## Define Section Variables

- **SECTION_NAME** = Picking-view
- **SECTION_ID** = picking-view
- **NN** = 03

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


Reading the product overview, section instructions, and section assets to understand the Picking-view implementation.



Checking for a references store and how barcode validation maps to reference/location codes:



Having reviewed the product plan and codebase, we have a few clarifying questions before creating the implementation plan:



Creating the implementation plan.


---

**User**

Implement the plan as specified, it is attached for your reference. Do NOT edit the plan file itself.

To-do's from the plan have already been created. Do not create them again. Mark them as in_progress as you work, starting with the first one. Don't stop until you have completed all the to-dos.

---

**Cursor**


Picking View is implemented as specified. Summary:

## Summary

**1. References store** — `client/src/stores/referencesStore.ts`
- `getReferences()` and `getReferenceById()`
- Sample references for REF-3301, REF-4420, REF-8842, REF-9201, REF-5512, REF-7710, REF-9923, REF-1105, REF-2201 (description, imageUrl, ean)

**2. Order store** — `client/src/sections/order-list/orderStore.ts`
- `getOrderById(orderId)`
- `hasAnyPickingDone(orderId)`
- `updateLineQuantityPicked(orderId, lineIndex)` — increments `quantityPicked` by 1
- `serveOrder(orderId)` — sets `state = 'Served'` and clears the reservation

**3. Picking View section** — `client/src/sections/picking-view/`
- `types.ts` — `Reference`, `Order`, `OrderLine`, `PickingViewProps` (includes `ean`)
- `components/PickingView.tsx`, `PickingLineCard.tsx`, `index.ts` — copied and wired to app imports

**4. PickingPage** — `client/src/sections/picking-view/PickingPage.tsx`
- Barcode checks: `byReference` (reference ID or EAN), `byLocation` (location code)
- Each valid scan adds 1 to `quantityPicked`
- Subscribes to order store for updates
- Back: if no picks, `releaseOrder`; otherwise just navigate
- Order complete: `serveOrder` and navigate to `/order-list`

**5. App routing** — `client/src/App.tsx`
- Replaced `PickingPlaceholder` with `PickingPage` for `/picking/:orderId`

Build passes without errors. From Order List you can use **Take order** or **Continue picking** to reach the Picking View, where you can:
- Type a barcode and press Enter (e.g. reference ID, EAN, or location code depending on order type)
- Use Back to return without picking or with partial picking
- Complete the last line to show the Order complete dialog and navigate back

---

**User**

Scanning errors shoud be shown in toast format, not as pop-up dialogs.
Clicking in a served order in the order list view should led the user to the picking view, but showing the actual state of all the lines, so the only possible action is clicking on the back button.

---

**Cursor**


Implementing changes:



Here’s a concise summary of the changes:

## Summary of Changes

### 1. Scan errors as toast instead of dialog
- **Installed** `sonner` for toasts
- **Added** `<Toaster />` in `index.tsx`
- **Updated** `PickingView`: removed the Invalid scan dialog
- **Updated** `PickingPage`: invalid scans call `toast.error('Invalid scan. The scanned barcode does not match the current line.')` instead of showing a dialog

### 2. Served orders open Picking View (read-only)
- **Order List**: Served orders are clickable and navigate to `/picking/:orderId`
- **`OrderListRow`**: For Served orders, the row is clickable (`cursor-pointer`, `role="button"`, keyboard support) and calls `onViewOrder(order.id)`
- **`OrderList` & `OrderListPage`**: Added `onViewOrder` / `handleViewOrder` to handle this

### 3. Read-only Picking View for served orders
- **`PickingView`**: New `readOnly` prop that:
  - Hides the barcode input
  - Hides the Order complete dialog
  - Shows all lines by their state (all completed when Served), with no “current” line
- **`PickingPage`**: When `order.state === 'Served'`:
  - Passes `readOnly={true}`, `currentLineIndex={-1}`, `onScan={undefined}`
  - Only the Back button remains usable

---

**User**

successfull scans should trigger a short high-pitched beep.
Incorrect scans, in addition to triggering the toast, should produce a long low-pitched beep.

---

**Cursor**


Audio feedback for scans is in place:

**`client/src/lib/audio.ts`**
- `playBeepSuccess()` – short high-pitched beep (1200 Hz, 80 ms)
- `playBeepError()` – longer low-pitched beep (200 Hz, 500 ms)

**`PickingPage.tsx`**
- Valid scan → `playBeepSuccess()` before updating quantity
- Invalid scan → `playBeepError()` before showing the toast

Both use the Web Audio API; failures (e.g. blocked autoplay) are handled without affecting the rest of the flow.

---

**User**

Orders shoud show their type (by reference or by location), both in their header at the picking view and at the card in the order list view. This is neccessary so the operators can know wether to scan the article or the location code.

---

**Cursor**


Order picking type is now shown in both places:

**Picking View header**  
Added to the metadata line:
- "Scan product" for `byReference` orders  
- "Scan location" for `byLocation` orders  

Example: `Priority: Medium · Scan product · Fragile items in lines 2–3`

**Order List card**  
Added an outlined badge next to the order ID and other badges:
- "Scan product" for `byReference`  
- "Scan location" for `byLocation`

