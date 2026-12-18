import { FileText } from 'lucide-react'
import { stagger } from 'motion/react'

import { cn } from '#/utils/cn'
import { useInViewSequence } from '#/hooks/use-in-view-sequence'

const easeOut = [0.22, 1, 0.36, 1] as const

const documents = [
  { title: 'Product Designer', edited: 'Edited 2 days ago' },
  { title: 'Frontend Engineer', edited: 'Edited yesterday' },
  { title: 'Senior Engineer, final', edited: 'Edited just now', accent: true },
]

export function FolderIllustration() {
  const scope = useInViewSequence<HTMLDivElement>(async (animate, instant) => {
    await animate(
      '[data-sheet]',
      { opacity: [0, 1], y: [48, 0] },
      instant
        ? { duration: 0 }
        : {
            duration: 0.8,
            ease: easeOut,
            delay: stagger(0.12, { startDelay: 0.1 }),
          },
    )
  })

  return (
    <div className="grid place-items-center py-8" aria-hidden="true">
      <div ref={scope} className="group relative w-full max-w-120 aspect-5/4">
        <div className="folder-back absolute inset-x-0 bottom-0 top-[8%] rounded-overlay rounded-tl-none bg-cream-200" />

        {documents.map((doc, i) => (
          <div
            key={doc.title}
            data-sheet
            className="absolute inset-x-[7%] bottom-[4%] opacity-0"
            style={{
              top: `${12 + i * 13}%`,
              ['--lift' as string]: `${10 + i * 6}px`,
            }}
          >
            <div className="h-full flex items-start gap-3 p-3.5 rounded-card bg-surface border border-border shadow-card transition-transform duration-500 ease-out-quint group-hover:-translate-y-(--lift)">
              <span
                className={cn(
                  'grid place-items-center size-8 shrink-0 rounded-control',
                  doc.accent
                    ? 'bg-accent-soft text-accent'
                    : 'bg-surface-hover text-secondary',
                )}
              >
                <FileText size={16} />
              </span>
              <span className="flex flex-col text-[0.8125rem]">
                <strong className="font-semibold">{doc.title}</strong>
                <span className="text-xs text-secondary">{doc.edited}</span>
              </span>
            </div>
          </div>
        ))}

        <div className="absolute inset-x-0 bottom-0 top-[54%] flex items-end p-[7%] rounded-overlay bg-cream-100 shadow-[0_-1px_0_var(--color-cream-200),var(--shadow-popover)]">
          <span className="folder-emboss">Resume</span>
        </div>
      </div>
    </div>
  )
}
