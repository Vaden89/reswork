import { Plus } from 'lucide-react'
import { Button } from '#/components/common/button'

/** Title block at the top of every editor section. */
export function FormSectionHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col gap-1 pb-5 border-b border-border">
      <h2 className="text-heading-2 font-semibold">{title}</h2>
      <p className="text-sm text-secondary">{description}</p>
    </div>
  )
}

/** Sub-heading with an optional "Add …" action, used above repeatable cards. */
export function FormSubsectionHeader({
  title,
  addLabel,
  onAdd,
}: {
  title: string
  addLabel?: string
  onAdd?: () => void
}) {
  return (
    <div className="w-full flex items-center justify-between">
      <h3 className="text-heading-3 font-medium">{title}</h3>
      {addLabel && onAdd && (
        <Button
          text={addLabel}
          variants="ghost"
          size="sm"
          icon={<Plus size={16} />}
          iconPosition="left"
          onClick={onAdd}
        />
      )}
    </div>
  )
}
