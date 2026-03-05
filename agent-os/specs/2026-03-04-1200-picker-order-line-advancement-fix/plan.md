# Picker Order Line Advancement Bug — Plan

## Summary

Fix the picking flow so the current order line remains selected until its quantity is fully picked. Advancement to the next line occurs only when `quantityPicked >= quantity` for the current line. Order complete is shown only when all lines are complete.

## Bug Behavior (Current)

| Action | Current (bug) | Expected |
|--------|---------------|----------|
| Scan 1 of 3 on line 0 | Advances to line 1 | Stay on line 0 |
| Scan 3 of 3 on line 0 | Advances to line 1 (or order complete) | Advance to line 1 (or order complete) |
| Last line, scan 1 of 2 | Shows order complete (wrong) | Stay on last line |

## Fix

In `handleScan`, after `updateLineQuantityPicked` and `setOrder(updated)`:

1. Read the current line from `updated.lines[currentLineIndex]`.
2. If `currentLine.quantityPicked >= currentLine.quantity` (current line is complete):
   - Call `findNextIncompleteLineIndex(updated, currentLineIndex)`.
   - If `nextIdx === null` → all lines complete → `setShowOrderComplete(true)`.
   - Else → `setCurrentLineIndex(nextIdx)`.
3. Else (current line still has quantity remaining):
   - Do not change `currentLineIndex`; operator stays on the same line.

## Tasks

### Task 1: Update handleScan logic in PickingPage.tsx

**File:** `client/src/sections/picking-view/PickingPage.tsx`

**Change:** Replace the post-update block (lines 101–107) with:

```ts
const currentLine = updated.lines[currentLineIndex]
const isCurrentLineComplete = currentLine && currentLine.quantityPicked >= currentLine.quantity

if (isCurrentLineComplete) {
  const nextIdx = findNextIncompleteLineIndex(updated, currentLineIndex)
  if (nextIdx === null) {
    setShowOrderComplete(true)
  } else {
    setCurrentLineIndex(nextIdx)
  }
}
// else: stay on current line — no state change
```

**Verification:** Manual test or add/run unit test (see Task 2).

### Task 2: Add or run tests (optional but recommended)

**Option A:** Add a test in `client/src/sections/picking-view/PickingPage.test.tsx` (or equivalent) that:
- Mocks `getOrder` and `updateLineQuantityPicked`.
- Renders PickingPage with an order where line 0 has quantity 3, quantityPicked 0.
- Simulates a valid scan.
- Asserts that after the scan, the current line index is still 0 (or that the highlighted line is still line 0).

**Option B:** If no picking tests exist, document a manual test checklist in the spec and run manually.

### Task 3: Manual verification

- Order with line 0 (qty 3), line 1 (qty 1): scan line 0 three times → should advance to line 1 after third scan; order complete after fourth scan.
- Order with single line (qty 2): scan twice → order complete only after second scan.
- Order with line 0 (qty 1), line 1 (qty 1): scan line 0 once → advances to line 1; scan line 1 once → order complete.
