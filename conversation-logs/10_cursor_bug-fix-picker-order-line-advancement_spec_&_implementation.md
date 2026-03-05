# Order line selection bug in simple-picker
_Exported on 3/4/2026 at 11:49:09 GMT+1 from Cursor (2.5.26)_

---

**User**

There is a bug in simple-picker. When operator scans a product or location (depending on the order type), the application selects automatically the next order line. It should remain in the same order line until completed, passing to the next order line only when there are no quantity remaining. When all the order lines have been completed, the order is then served.
Diagnose this bug, explain the possible causes and plan actions to solve the situation.

---

**Cursor**


Searching the workspace for the simple-picker project and how order-line selection works.



Exploring the simple-picker structure and scanning/order-line logic:



Reading the key picking logic to trace the flow:



Diagnosing the bug and proposing a fix.



## Bug Diagnosis: Premature Order Line Advancement in simple-picker

### Root cause

The bug is in **`PickingPage.tsx`**, in `handleScan`. After each successful scan it always advances to the "next" incomplete line instead of checking whether the current line is fully picked.

### What happens

1. Operator scans product/location → scan is valid → `updateLineQuantityPicked` runs for the current line.
2. `handleScan` calls:
   ```ts
   const nextIdx = findNextIncompleteLineIndex(updated, currentLineIndex)
   ```
3. `findNextIncompleteLineIndex` looks only at lines after `currentLineIndex` (from `currentLineIndex + 1` onward). It never considers the current line.
4. That leads to:

   - **Current line still incomplete**: The current line may still need more picks (e.g. 1/3), but the code moves to the next incomplete line or shows "order complete" instead of staying on the current line.
   - **Wrong "order complete"**: If the current line is the last line and still incomplete, there is no line after it, so `nextIdx === null` → "order complete" is shown even though the last line is not finished.

### Code behavior

```21:27:c:\Users\ricar\Documents\Projects\simple-picker\client\src\sections\picking-view\PickingPage.tsx
function findNextIncompleteLineIndex(order: Order, fromIndex: number): number | null {
  for (let i = fromIndex + 1; i < order.lines.length; i++) {
    const line = order.lines[i]
    if (line.quantityPicked < line.quantity) return i
  }
  return null
}
```

`fromIndex + 1` means the current line at `fromIndex` is never evaluated.

```100:107:c:\Users\ricar\Documents\Projects\simple-picker\client\src\sections\picking-view\PickingPage.tsx
        const nextIdx = findNextIncompleteLineIndex(updated, currentLineIndex)
        if (nextIdx === null) {
          setShowOrderComplete(true)
        } else {
          setCurrentLineIndex(nextIdx)
        }
```

So on every scan, the code either advances to the next incomplete line or shows "order complete", without ever checking whether the current line still has remaining quantity.

---

## Action plan

### 1. Change the post-scan logic in `handleScan`

- After updating the order, check whether the **current** line is complete:  
  `quantityPicked >= quantity`.
- Only if the current line is complete:
  - Use `findNextIncompleteLineIndex(updated, currentLineIndex)` to get the next incomplete line.
  - If `nextIdx === null` → all lines are complete → show order complete.
  - Else → move to that line with `setCurrentLineIndex(nextIdx)`.
- If the current line is not complete, leave `currentLineIndex` unchanged.

### 2. Optional: add a helper

- Introduce a helper (e.g. `findFirstIncompleteLineIndex`) or reuse the existing one so that:
  - After a scan, if the current line is complete, you call `findFirstIncompleteLineIndex(updated)` (or an equivalent that finds the first line with `quantityPicked < quantity`).
- This keeps the flow clear: current line complete → find next incomplete line → update index or show order complete.

### 3. Suggested logic change (pseudocode)

```
after updateLineQuantityPicked and setOrder(updated):
  currentLine = updated.lines[currentLineIndex]
  if currentLine.quantityPicked >= currentLine.quantity:
    nextIdx = findNextIncompleteLineIndex(updated, currentLineIndex)
    if nextIdx === null:
      setShowOrderComplete(true)
    else:
      setCurrentLineIndex(nextIdx)
  // else: stay on current line, no state change
```

### 4. Recommended tests

- Line with quantity 3: after 1 scan, focus stays on the same line; after 3 scans, it advances to the next line.
- Last line incomplete: ensure "order complete" is not shown until that line is fully picked.
- Multi-line order: ensure progression only happens when each line reaches its target quantity.

If you want, I can outline the exact code edits for `PickingPage.tsx` and any tests.

---

**User**

/shape-spec specify the solution for the bug commented above

---

**Cursor**


Checking existing shape spec format in the project:



Checking for an `agent-os/standards` index and the correct spec folder structure:



Creating the shape spec for the bug fix:



Here’s the shape spec that was added:

---

## Shape spec created

**Location:** `agent-os/specs/2026-03-04-1200-picker-order-line-advancement-fix/`

### Contents

| File | Purpose |
|------|---------|
| **shape.md** | Scope, decisions, and context for the fix |
| **plan.md** | Behavior comparison, fix approach, and implementation tasks |
| **references.md** | List of affected files and data model notes |

### Main fix (from plan.md)

In `handleScan`, after updating the order, add a check that the **current** line is complete before advancing:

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

### Tasks

1. **Task 1:** Change `handleScan` logic in `PickingPage.tsx` as above.  
2. **Task 2:** Add or run tests (optional).  
3. **Task 3:** Manually verify with the described scenarios.

Implementation can proceed from this plan.

---

**User**

ok, proceed with it

---

**Cursor**


The fix is in place. The picker now only advances to the next order line when the current line is fully picked.

**Update in `PickingPage.tsx`:**

The app now checks whether the current line is complete (`quantityPicked >= quantity`) after each scan. If it is complete, it advances to the next incomplete line or shows "order complete". If it still has remaining quantity, it stays on the same line.

**How to verify:** Run through an order with line 0 (qty 3) and line 1 (qty 1). After 1 scan on line 0, the focus should remain on line 0; it should move to line 1 only after the third scan.

