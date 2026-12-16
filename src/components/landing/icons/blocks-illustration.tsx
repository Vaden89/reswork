import { GripVertical } from 'lucide-react'
import { stagger } from 'motion/react'

import { cn } from '#/utils/cn'
import { useInViewSequence } from '#/hooks/use-in-view-sequence'

const fieldClassName =
  'block h-3.5 rounded-[3px] bg-surface-hover border border-border'

/**
 * Editor blocks that drop in one by one, then the active block "types" a line.
 */
export function BlocksIllustration() {
  const scope = useInViewSequence<HTMLDivElement>(async (animate, instant) => {
    await animate(
      '[data-block]',
      { opacity: [0, 1], y: [-12, 0] },
      instant
        ? { duration: 0 }
        : {
            type: 'spring',
            stiffness: 380,
            damping: 30,
            delay: stagger(0.1, { startDelay: 0.15 }),
          },
    )
    await animate(
      '[data-typing-bar]',
      { scaleX: [0, 1] },
      instant ? { duration: 0 } : { duration: 1.2, ease: 'linear' },
    )
  })

  return (
    <div ref={scope} className="w-[78%] flex flex-col gap-2.5">
      <Block label="Contact">
        <span className="flex gap-1.5">
          <span className={cn(fieldClassName, 'flex-1')} />
          <span className={cn(fieldClassName, 'flex-1')} />
        </span>
      </Block>

      <Block label="Experience" active>
        <span className={cn(fieldClassName, 'w-full')} />
        <span className="block h-1 rounded-[2px] bg-surface-hover overflow-hidden">
          <span
            data-typing-bar
            className="block h-full w-[72%] rounded-[2px] bg-accent origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </span>
      </Block>

      <Block label="Skills">
        <span className="flex flex-wrap gap-1">
          {['TypeScript', 'React', 'SQL'].map((skill) => (
            <span
              key={skill}
              className="text-[10px] px-2 py-0.5 rounded-full bg-surface-hover border border-border text-secondary"
            >
              {skill}
            </span>
          ))}
        </span>
      </Block>
    </div>
  )
}

function Block({
  label,
  active = false,
  children,
}: {
  label: string
  active?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      data-block
      className={cn(
        'flex gap-2 py-3 pr-3 pl-2 bg-surface border rounded-control opacity-0',
        active ? 'border-primary shadow-popover' : 'border-border shadow-card',
      )}
    >
      <GripVertical size={14} className="text-muted mt-px shrink-0" />
      <div className="flex-1 flex flex-col gap-2">
        <span className="text-[11px] font-semibold tracking-[0.02em]">
          {label}
        </span>
        {children}
      </div>
    </div>
  )
}
