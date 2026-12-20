import { useId } from 'react'
import { Trash2 } from 'lucide-react'

export function DeleteCardBtn({
  onDelete,
  toolTip,
}: {
  onDelete: () => void
  toolTip: string
}) {
  const tooltipId = useId()

  return (
    <div className="absolute top-2 right-2">
      <button
        type="button"
        onClick={onDelete}
        aria-label={toolTip}
        aria-describedby={tooltipId}
        className="group relative flex size-8 items-center justify-center rounded-control text-danger transition-colors hover:bg-danger-soft"
      >
        <Tooltip id={tooltipId} label={toolTip} align="right" />
        <Trash2 size={16} />
      </button>
    </div>
  )
}

export function Tooltip({
  id,
  label,
  align = 'center',
}: {
  id: string
  label: string
  align?: 'center' | 'right'
}) {
  return (
    <span
      id={id}
      role="tooltip"
      className={`pointer-events-none absolute bottom-full mb-2 flex translate-y-1 scale-95 items-center justify-center rounded-control bg-primary px-3 py-1 text-white opacity-0 shadow-popover transition-all duration-(--duration-base) ease-out-quint group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 ${
        align === 'right' ? '-right-1' : 'left-1/2 -translate-x-1/2'
      }`}
    >
      <span className="whitespace-nowrap text-xs">{label}</span>
      <span
        className={`absolute top-full size-2 -translate-y-1/2 rotate-45 bg-primary ${
          align === 'right' ? 'right-3' : 'left-1/2 -translate-x-1/2'
        }`}
      />
    </span>
  )
}
