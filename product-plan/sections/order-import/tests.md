# Test Specs: Order Import

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

Order Import lets users load orders from a JSON file via drag-drop or file picker. Import button is disabled until a file is selected. Success shows message and OK; error shows message and Dismiss.

---

## User Flow Tests

### Flow 1: Select File via Drop

**Scenario:** User drops a JSON file onto the drop zone.

**Steps:**
1. User drags a .json file over the drop zone
2. User drops the file

**Expected Results:**
- [ ] onFileSelect called with the File object
- [ ] (Integration) selectedFileName set; status = fileSelected
- [ ] Import button becomes enabled

**Failure: Non-JSON file**
- [ ] If file is not .json, behavior is implementation-defined (may still call onFileSelect; validation on import)

---

### Flow 2: Select File via Click

**Scenario:** User clicks drop zone to open file picker.

**Steps:**
1. User clicks the drop zone
2. File picker opens
3. User selects a .json file

**Expected Results:**
- [ ] onFileSelect called with the File object
- [ ] Import button becomes enabled

---

### Flow 3: Clear File

**Scenario:** User clears the selected file.

**Setup:**
- File already selected (status = fileSelected)

**Steps:**
1. User clicks X button next to filename

**Expected Results:**
- [ ] onFileClear called
- [ ] (Integration) selectedFileName cleared; status = idle
- [ ] Import button becomes disabled

---

### Flow 4: Successful Import

**Scenario:** User imports valid JSON; success message shown.

**Setup:**
- File selected; status = fileSelected

**Steps:**
1. User clicks "Import"
2. Parent validates and persists; sets status = success, successMessage = "5 orders imported"
3. Success message box appears
4. User clicks "OK"

**Expected Results:**
- [ ] onImport called when Import clicked
- [ ] Success message: "5 orders imported"
- [ ] Message: "You will be returned to the order list."
- [ ] onSuccessAcknowledge called when OK clicked
- [ ] (Integration) Navigate to order list

---

### Flow 5: Failed Import

**Scenario:** Import fails; error message shown.

**Setup:**
- File selected; parent validates and fails; sets status = error, errorMessage = "Not a valid JSON file"

**Expected Results:**
- [ ] Error message box visible
- [ ] Heading: "Import failed"
- [ ] errorMessage displayed
- [ ] "Dismiss" button visible

**Steps:**
1. User clicks "Dismiss"

**Expected Results:**
- [ ] onErrorDismiss called
- [ ] (Integration) Remain on import view; can select different file

---

## Component Interaction Tests

### OrderImport

**Renders correctly:**
- [ ] Heading "Order Import"
- [ ] Subheading "Load orders from a JSON file"
- [ ] Drop zone with "Drag a JSON order file here, or click to select"
- [ ] Import button visible
- [ ] Import button disabled when status = idle
- [ ] Import button enabled when status = fileSelected
- [ ] Import button shows "Importing…" when status = importing

**Empty state (idle):**
- [ ] No filename displayed
- [ ] No success/error messages

---

## Sample Test Data

Use `sample-data.json` for sampleValidJsonMinimal, sampleValidJsonFull, and sampleErrors.

```typescript
const mockValidJson = {
  orders: [{ id: "ORD-1", client: "Test", priority: 1, comments: "", pickingType: "byReference", lines: [{ referenceId: "REF-1", quantity: 2, locationCode: "A-01-01" }] }],
  references: { "REF-1": { id: "REF-1", description: "Product" } },
};
```
