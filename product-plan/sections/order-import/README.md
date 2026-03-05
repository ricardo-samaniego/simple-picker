# Order Import

## Overview

The Order Import section lets operators load orders into the system by uploading a JSON file. The UI provides a drag-and-drop area (or click to open file picker) and an Import button that stays disabled until a file is selected. On success, the user sees a confirmation message and is navigated back to the order list. On failure, a detailed error message is shown and the user remains on the import view.

## User Flows

- Drag a JSON file onto the drop area, or click the area to open the file picker
- Once a file is selected, the Import button becomes enabled
- Click Import to start the import process
- On success: show message (e.g. "X orders imported"), navigate back to order list
- On failure: show detailed error message, remain on import view

## Validation Rules

Any error prevents import. The JSON must have:
- **orders:** array; each order: id, client, priority, comments, pickingType, lines (non-empty)
- **Lines:** referenceId, quantity, locationCode; quantityPicked optional (default 0)
- **references:** present; one entry per referenceId; each: id, description (required)

Import expansion: add receptionDate (current), state ("Pending"), reservedByOperatorId (null).

## Design Decisions

- Drop zone: dashed border; amber on file selected
- Import button: amber primary; disabled until file selected
- Success: teal message box; Error: red message box

## Data Shapes

**Entities:** ImportStatus (idle | fileSelected | importing | success | error)

**Props:** status, selectedFileName, successMessage, errorMessage

## Components Provided

- `OrderImport` — Main container with drop zone, Import button, success/error messages

## Callback Props

| Callback             | Triggered When                          |
|----------------------|-----------------------------------------|
| `onFileSelect`       | User selects file (drag-drop or picker) |
| `onFileClear`        | User clears selected file (X button)    |
| `onImport`           | User clicks Import                      |
| `onSuccessAcknowledge` | User clicks OK after success          |
| `onErrorDismiss`     | User clicks Dismiss after error         |
