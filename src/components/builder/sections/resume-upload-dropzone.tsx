import { useRef, useState } from 'react'
import { FileText, Plus, X } from 'lucide-react'
import { cn } from '#/utils/cn'
import { formatFileSize } from '#/utils/file'
import type { PdfExtractionState } from '#/hooks/use-pdf-text-extraction'

export function ResumeUploadDropzone({
  state,
  onSelectFile,
  onRemove,
}: {
  state: PdfExtractionState
  onSelectFile: (file: File | undefined) => void
  onRemove: () => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  if (state.status !== 'idle') {
    return (
      <div className="w-full flex items-center gap-3 p-4 border border-border rounded-card">
        <div className="p-2 bg-accent-soft rounded-control text-accent">
          <FileText size={20} />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-semibold truncate">{state.file.name}</span>
          <span className="text-xs text-secondary">
            {state.status === 'extracting'
              ? 'Extracting text…'
              : formatFileSize(state.file.size)}
          </span>
        </div>
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove file"
          className="ml-auto flex size-8 items-center justify-center rounded-control text-secondary transition-colors hover:bg-surface-hover hover:text-primary"
        >
          <X size={18} />
        </button>
      </div>
    )
  }

  return (
    <div className="w-full flex flex-col gap-2">
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setIsDragging(false)
          onSelectFile(e.dataTransfer.files[0])
        }}
        className={cn(
          'w-full py-16 border-2 border-dashed rounded-card flex items-center flex-col gap-2 text-sm text-center cursor-pointer transition-colors duration-(--duration-fast)',
          isDragging
            ? 'border-accent bg-accent-soft'
            : 'border-accent/50 hover:border-accent hover:bg-accent-soft/50',
        )}
      >
        <div className="relative">
          <div className="p-1.5 bg-surface-sunken rounded-control border border-white text-secondary">
            <Plus size={20} />
          </div>
          <div className="w-full h-full bg-surface-sunken rounded-control absolute -top-1.5 -right-1.5 -z-1" />
        </div>
        <span className="font-semibold text-secondary">
          Drag and Drop or{' '}
          <span className="text-accent underline underline-offset-2">
            Click to Browse
          </span>
        </span>
        <span className="eyebrow text-secondary">Max file size: 1 MB</span>
        <input
          type="file"
          accept="application/pdf"
          ref={inputRef}
          className="hidden"
          onChange={(e) => {
            onSelectFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />
      </div>
      {state.error && (
        <span role="alert" className="text-xs text-danger">
          {state.error}
        </span>
      )}
    </div>
  )
}
