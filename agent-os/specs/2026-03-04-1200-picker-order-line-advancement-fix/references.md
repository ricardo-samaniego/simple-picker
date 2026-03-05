# References for Picker Order Line Advancement Fix

## Affected Files

### PickingPage.tsx

- **Location:** `client/src/sections/picking-view/PickingPage.tsx`
- **Relevance:** Contains `handleScan` and the buggy post-scan logic.
- **Key functions:**
  - `findFirstIncompleteLineIndex` — used on order load; correct.
  - `findNextIncompleteLineIndex` — used after scan; only searches from `fromIndex + 1`, never current line.
  - `handleScan` — lines 87–111; the block at 101–107 needs the fix.

### orders.ts

- **Location:** `client/src/services/orders.ts`
- **Relevance:** `updateLineQuantityPicked` increments quantity by 1; no change needed.

### PickingView, PickingLineCard

- **Location:** `client/src/sections/picking-view/components/`
- **Relevance:** Receive `currentLineIndex` and render lines; no changes needed.

## Data Model

- **OrderLine:** `quantity`, `quantityPicked`, `referenceId`, `locationCode`
- Line is complete when `quantityPicked >= quantity`.
