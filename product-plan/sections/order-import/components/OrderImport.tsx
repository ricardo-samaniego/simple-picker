import { useRef } from 'react'
import type { OrderImportProps } from '../types'
import { Button } from '../../../components/ui/button'
import { Upload, CheckCircle, AlertCircle, X } from 'lucide-react'
import { cn } from '../../../lib/utils'

export function OrderImport({
  status,
  selectedFileName,
  successMessage,
  errorMessage,
  onFileSelect,
  onFileClear,
  onImport,
  onSuccessAcknowledge,
  onErrorDismiss,
}: OrderImportProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file?.name.endsWith('.json')) {
      onFileSelect(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleClick = () => {
    inputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) onFileSelect(file)
    e.target.value = ''
  }

  const isFileSelected = status === 'fileSelected' || status === 'importing'
  const isSuccess = status === 'success'
  const isError = status === 'error'

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-xl font-semibold text-stone-900 dark:text-stone-100">
          Order Import
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          Load orders from a JSON file
        </p>
      </div>

      {/* Drop zone */}
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={cn(
          'flex min-h-[160px] cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-6 transition-colors',
          isFileSelected
            ? 'border-amber-300 bg-amber-50/50 dark:border-amber-700 dark:bg-amber-950/20'
            : 'border-stone-300 hover:border-amber-400 hover:bg-stone-50 dark:border-stone-600 dark:hover:border-amber-700 dark:hover:bg-stone-900/50'
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleFileChange}
        />
        <Upload className="size-10 text-stone-400 dark:text-stone-500" />
        <p className="text-center text-sm font-medium text-stone-700 dark:text-stone-300">
          Drag a JSON order file here, or click to select
        </p>
        {selectedFileName && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600 dark:text-stone-400">
              {selectedFileName}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onFileClear?.()
              }}
              className="rounded p-1 text-stone-400 hover:bg-stone-200 hover:text-stone-600 dark:hover:bg-stone-600 dark:hover:text-stone-300"
              aria-label="Clear file"
            >
              <X className="size-4" />
            </button>
          </div>
        )}
      </div>

      {/* Import button */}
      <Button
        disabled={!isFileSelected || status === 'importing'}
        onClick={onImport}
        className="w-full bg-amber-600 hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500 sm:w-auto"
      >
        {status === 'importing' ? 'Importing…' : 'Import'}
      </Button>

      {/* Success message */}
      {isSuccess && successMessage && (
        <div className="flex items-start gap-3 rounded-lg border border-teal-200 bg-teal-50 p-4 dark:border-teal-800 dark:bg-teal-950/30">
          <CheckCircle className="size-5 shrink-0 text-teal-600 dark:text-teal-400" />
          <div className="flex-1">
            <p className="font-medium text-teal-800 dark:text-teal-200">
              {successMessage}
            </p>
            <p className="text-sm text-teal-600 dark:text-teal-400">
              You will be returned to the order list.
            </p>
            <Button
              onClick={onSuccessAcknowledge}
              className="mt-3 bg-teal-600 hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              OK
            </Button>
          </div>
        </div>
      )}

      {/* Error message */}
      {isError && errorMessage && (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-950/30">
          <AlertCircle className="size-5 shrink-0 text-red-600 dark:text-red-400" />
          <div className="flex-1">
            <p className="font-medium text-red-800 dark:text-red-200">
              Import failed
            </p>
            <p className="text-sm text-red-700 dark:text-red-300">
              {errorMessage}
            </p>
            <Button
              variant="outline"
              onClick={onErrorDismiss}
              className="mt-3 border-red-300 text-red-700 hover:bg-red-100 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-900/50"
            >
              Dismiss
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
