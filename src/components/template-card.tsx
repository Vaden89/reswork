import type { Template } from '#/data/templates/registry'

export function TemplateCard({
  template,
  isSelected,
  onSelect,
}: {
  template: Template
  isSelected: boolean
  onSelect: () => void
}) {
  return (
    <button
      role="radio"
      type="button"
      aria-pressed={isSelected}
      className="w-4/5 lg:w-1/3 shrink-0 flex flex-col gap-4 text-left snap-center rounded-card"
      onClick={onSelect}
    >
      <img
        src={template.image}
        alt=""
        className={`sm:w-4/5 aspect-auto rounded-card transition-[box-shadow,scale] duration-(--duration-base) ease-out-quint ${
          isSelected
            ? 'ring-2 ring-offset-2 ring-offset-canvas ring-primary scale-[1.02]'
            : 'ring-1 ring-border hover:ring-border-strong'
        }`}
      />
      <div className="flex flex-col">
        <span className="text-heading-4 font-semibold">{template.label}</span>
        <span className="text-xs text-accent">{template.subText}</span>
      </div>
    </button>
  )
}
