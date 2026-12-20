import { Trash2 } from 'lucide-react'
import { Button } from './button'

export function RemoveButton({
  label,
  onClick,
  className,
}: {
  label: string
  onClick: () => void
  className?: string
}) {
  return (
    <Button
      variants="danger-ghost"
      size="icon"
      aria-label={label}
      title={label}
      icon={<Trash2 size={18} />}
      onClick={onClick}
      className={className}
    />
  )
}
