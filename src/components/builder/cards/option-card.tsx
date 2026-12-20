import { cn } from '#/utils/cn'
import type { ReactNode } from 'react'

export function OptionCard({
  icon,
  title,
  description,
  isSelected,
  onClick,
}: {
  icon: ReactNode
  title: string
  description: string
  isSelected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={isSelected}
      onClick={onClick}
      className={cn(
        'w-full text-left border rounded-card bg-surface p-5 flex justify-between items-center gap-4 transition-colors duration-(--duration-fast)',
        isSelected
          ? 'border-accent ring-1 ring-accent'
          : 'border-border hover:border-border-strong',
      )}
    >
      <div className="flex items-center gap-4">
        <div
          className={cn(
            'rounded-control p-3 w-fit transition-colors',
            isSelected
              ? 'bg-accent-soft text-accent'
              : 'bg-surface-hover text-primary',
          )}
        >
          {icon}
        </div>
        <div>
          <span className="text-base font-semibold">{title}</span>
          <span className="text-sm block text-secondary">{description}</span>
        </div>
      </div>
      <div
        className={cn(
          'size-5 shrink-0 rounded-full flex items-center justify-center transition-colors',
          isSelected ? 'bg-accent' : 'border border-border-strong',
        )}
      >
        <div className="size-2 rounded-full bg-white" />
      </div>
    </button>
  )
}
