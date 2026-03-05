# Test Specs: Picking View

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Picking View displays order metadata and a scrollable list of line cards. Operators scan barcodes to confirm picks. Correct scans advance; incorrect scans show Invalid scan dialog. Last line completed shows Order complete dialog. Back button returns to order list.

---

## User Flow Tests

### Flow 1: View Order and Lines

**Scenario:** Operator opens Picking View for an order.

**Setup:**
- order, references, currentLineIndex = 0

**Expected Results:**
- [ ] Order ID displayed (font-mono)
- [ ] Client name displayed
- [ ] Priority and comments displayed
- [ ] Back button visible
- [ ] Line cards rendered in order
- [ ] First pending line shows current status (amber highlight)
- [ ] Completed lines show teal tint and check icon

---

### Flow 2: Correct Barcode Scan

**Scenario:** Operator scans correct barcode for current line.

**Setup:**
- currentLineIndex = 1 (second line)
- Barcode input receives value + Enter

**Steps:**
1. User scans barcode (simulate: type value + Enter in hidden input)
2. Parent validates, updates quantityPicked, advances currentLineIndex

**Expected Results:**
- [ ] onScan called with scanned value
- [ ] (Integration) Line advances; next line becomes current

---

### Flow 3: Incorrect Barcode Scan

**Scenario:** Operator scans wrong barcode; must acknowledge error.

**Setup:**
- showScanError = true

**Expected Results:**
- [ ] Invalid scan dialog visible
- [ ] Dialog shows "Invalid scan" title
- [ ] Message: "The scanned barcode does not match the current line..."
- [ ] Acknowledge button visible

**Steps:**
1. User clicks "Acknowledge"

**Expected Results:**
- [ ] onDismissScanError called
- [ ] Dialog closes

---

### Flow 4: Order Complete

**Scenario:** Operator completes last line; confirmation dialog appears.

**Setup:**
- showOrderComplete = true

**Expected Results:**
- [ ] Order complete dialog visible
- [ ] Dialog shows "Order complete" title
- [ ] Message: "All items have been picked. You will return to the order list."
- [ ] OK button visible

**Steps:**
1. User clicks "OK"

**Expected Results:**
- [ ] onOrderComplete called

---

### Flow 5: Back to Order List

**Scenario:** Operator leaves Picking View.

**Steps:**
1. User clicks "Back" button

**Expected Results:**
- [ ] onBack called
- [ ] (Integration) Navigate to order list

---

## Component Interaction Tests

### PickingLineCard

**Renders correctly:**
- [ ] Product image displayed (or placeholder)
- [ ] Reference description displayed
- [ ] Reference ID (font-mono) displayed
- [ ] Location code displayed
- [ ] Quantity served/ordered displayed (e.g. "2/3")
- [ ] Completed line shows check icon overlay

**Status styling:**
- [ ] completed: teal border/background
- [ ] current: amber border, ring
- [ ] pending: neutral border/background

---

## Sample Test Data

Use data from `sample-data.json` or:

```typescript
const mockOrder = {
  id: "ORD-2025-0845",
  client: "SuperMart Central",
  priority: 2,
  comments: "Fragile items in lines 2–3",
  pickingType: "byReference",
  lines: [
    { referenceId: "REF-3301", quantity: 3, quantityPicked: 3, locationCode: "D-01-15" },
    { referenceId: "REF-4420", quantity: 1, quantityPicked: 0, locationCode: "A-05-03" },
  ],
};

const mockReferences = {
  "REF-3301": { id: "REF-3301", description: "Tomate triturado 400g", imageUrl: "..." },
  "REF-4420": { id: "REF-4420", description: "Conserva atún aceite", imageUrl: "..." },
};
```
