# Milestone 5: Order Import

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Sample data and validation rules
- Test specs focused on user-facing behavior

**Your job:**
- Integrate these components into your application
- Wire up file selection and import logic
- Implement JSON validation per spec
- Handle success (navigate to order list) and error (show message, remain on view)

The components are props-based — they accept status and fire callbacks. How you validate and persist the imported data is up to you.

---

## Goal

Implement the Order Import feature — load orders into the system by uploading a JSON file.

## Overview

The Order Import section lets operators load orders by uploading a JSON file. The UI provides a drag-and-drop area (or click to open file picker) and an Import button that stays disabled until a file is selected. On success, the user sees a confirmation message and is navigated back to the order list. On failure, a detailed error message is shown and the user remains on the import view.

**Key Functionality:**
- Drop area: drag JSON file or click to open file picker
- Import button: disabled until file selected
- Success: show message (e.g. "X orders imported"), navigate to order list
- Failure: show detailed error, remain on import view
- Clear selected file (X button) to reset

## Components Provided

Copy from `product-plan/sections/order-import/components/`:

- `OrderImport` — Main container with drop zone, Import button, success/error messages

## Props Reference

**Data props:** `status` (idle | fileSelected | importing | success | error), `selectedFileName`, `successMessage`, `errorMessage`

**Callback props:**

| Callback             | Triggered When                         |
|----------------------|----------------------------------------|
| `onFileSelect`       | User selects file (drag-drop or picker)|
| `onFileClear`        | User clears selected file              |
| `onImport`           | User clicks Import                     |
| `onSuccessAcknowledge` | User clicks OK after success         |
| `onErrorDismiss`     | User clicks Dismiss after error        |

## Validation Rules

Any error prevents import. The JSON must conform to:

- **orders:** array; each order: id, client, priority, comments, pickingType, lines (non-empty)
- **Lines:** referenceId, quantity, locationCode; quantityPicked optional (default 0)
- **references:** present; one entry per referenceId; each: id, description (required)

Import expansion: add receptionDate (current), state ("Pending"), reservedByOperatorId (null); add quantityPicked 0 if omitted; add imageUrl "" if omitted.

## Expected User Flows

### Flow 1: Successful Import
1. User drops or selects JSON file
2. Import button enables
3. User clicks Import
4. Parent sets status importing, then success; successMessage = "X orders imported"
5. User sees success message, clicks OK
6. **Outcome:** Navigate to order list

### Flow 2: Failed Import
1. User selects invalid JSON or file with validation errors
2. User clicks Import
3. Parent validates, sets status error, errorMessage = detailed message
4. User sees error message
5. User clicks Dismiss
6. **Outcome:** Remain on import view, can select different file

### Flow 3: Clear File
1. User has file selected
2. User clicks X to clear
3. **Outcome:** File cleared, Import disabled, drop zone reset

## Testing

See `product-plan/sections/order-import/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/order-import/README.md` — Feature overview
- `product-plan/sections/order-import/tests.md` — UI behavior test specs
- `product-plan/sections/order-import/components/` — React components
- `product-plan/sections/order-import/types.ts` — TypeScript interfaces
- `product-plan/sections/order-import/sample-data.json` — Sample valid JSON and error messages

## Done When

- [ ] OrderImport renders with drop zone and Import button
- [ ] File selection via drag-drop and click works
- [ ] Import button disabled until file selected
- [ ] Success flow: import, show message, OK navigates to order list
- [ ] Error flow: validation fails, show error, Dismiss remains on view
- [ ] Clear file resets state
