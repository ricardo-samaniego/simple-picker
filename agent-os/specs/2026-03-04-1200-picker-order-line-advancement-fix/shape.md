# Picker Order Line Advancement Bug — Shaping Notes

## Scope

Fix the premature order line advancement bug in Simple Picker. When an operator scans a product (byReference) or location (byLocation), the app currently advances to the next order line after every scan. **Correct behavior:** remain on the same order line until its quantity is fully picked (quantityPicked >= quantity); advance to the next line only when the current line has no remaining quantity; show "order complete" and allow serving only when all lines are complete.

## Problem Summary

- **Root cause:** In `handleScan` (PickingPage.tsx), after each valid scan the code calls `findNextIncompleteLineIndex(updated, currentLineIndex)`, which searches only from `currentLineIndex + 1` onward. It never checks whether the **current** line is complete.
- **Consequences:**
  - Line with quantity 3: after 1 scan (1/3 picked), focus jumps to the next line instead of staying on the current one.
  - Last line incomplete: `findNextIncompleteLineIndex` returns `null` → order complete is shown incorrectly.
  - Operator workflow is broken: cannot complete a multi-item line without being forced to the next line prematurely.

## Decisions

- **Fix location:** `client/src/sections/picking-view/PickingPage.tsx`, inside `handleScan`.
- **Logic change:** After `updateLineQuantityPicked` and `setOrder(updated)`, check if the **current** line (at `currentLineIndex`) is complete (`quantityPicked >= quantity`). Only if it is complete, then look for the next incomplete line; otherwise leave `currentLineIndex` unchanged.
- **Reuse existing helpers:** `findNextIncompleteLineIndex` remains as-is; `findFirstIncompleteLineIndex` is already used on order load and is unchanged.
- **No API changes:** Backend and `updateLineQuantityPicked` are correct; fix is client-side only.

## Context

- **Visuals:** None — behavioral fix; UI layout unchanged.
- **References:** PickingPage.tsx (handleScan, findNextIncompleteLineIndex), orders.ts (updateLineQuantityPicked).
- **Product alignment:** Core picking UX; aligns with operator workflow (pick full quantity per line, then advance).

## Out of Scope

- Changes to order line data model or API.
- Changes to PickingView, PickingLineCard, or other UI components.
- New features (e.g. skip line, partial complete).

## Standards Applied

- javascript/react-components — State updates and callbacks in PickingPage
- global/project-structure — Changes confined to picking-view section
