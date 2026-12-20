import { cn } from '#/utils/cn'

type SkeletonVariant = 'name' | 'meta' | 'rule' | 'heading' | 'line' | 'short'

const variants: Record<SkeletonVariant, string> = {
  name: 'w-[52%] h-2 bg-primary mb-0.5',
  meta: 'w-[70%] h-[3px] mb-1.5',
  rule: 'h-px bg-primary mt-[5px] mb-0.5',
  heading: 'w-[30%] h-1 bg-secondary mt-1.5',
  line: 'w-full',
  short: 'w-[64%]',
}

export function Sk({
  variant,
  center = false,
}: {
  variant: SkeletonVariant
  center?: boolean
}) {
  return (
    <span
      className={cn(
        'block h-1 rounded-xs bg-surface-sunken',
        variants[variant],
        center && 'mx-auto',
      )}
    />
  )
}

export const sheetClassName =
  'flex flex-col gap-[5px] p-[7%] bg-surface rounded-[4px]'
