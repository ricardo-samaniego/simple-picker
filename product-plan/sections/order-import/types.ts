/**
 * Order Import section types
 */

export type ImportStatus = 'idle' | 'fileSelected' | 'importing' | 'success' | 'error'

export interface OrderImportProps {
  /** Current import status */
  status: ImportStatus
  /** Selected file name (when file is selected) */
  selectedFileName?: string
  /** Success message (e.g. "5 orders imported") */
  successMessage?: string
  /** Error message when import fails */
  errorMessage?: string

  /** Called when user selects a file (via drag-drop or file picker) */
  onFileSelect: (file: File) => void
  /** Called when user clears the selected file */
  onFileClear?: () => void
  /** Called when user clicks Import */
  onImport: () => void
  /** Called when user acknowledges success (navigate back to order list) */
  onSuccessAcknowledge?: () => void
  /** Called when user dismisses the error (remain on import view) */
  onErrorDismiss?: () => void
}
