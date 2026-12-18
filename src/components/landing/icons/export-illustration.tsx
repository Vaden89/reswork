import { Check, Download, FileText } from 'lucide-react'

import { cn } from '#/utils/cn'
import { Sk, sheetClassName } from './resume-skeleton'
import { useInViewSequence } from '#/hooks/use-in-view-sequence'

export function ExportIllustration() {
  const scope = useInViewSequence<HTMLDivElement>(async (animate, instant) => {
    await animate(
      '[data-progress]',
      { scaleX: [0, 1] },
      instant
        ? { duration: 0 }
        : { duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.3 },
    )
    await animate(
      '[data-export-done]',
      { opacity: [0, 1], scale: [0.9, 1] },
      instant
        ? { duration: 0 }
        : { type: 'spring', stiffness: 500, damping: 28 },
    )
  })

  return (
    <div ref={scope} className="w-[58%] flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-cream-800">
          <FileText size={12} />
          resume.pdf
        </span>
        <span className="inline-flex items-center gap-1 h-6 px-2 rounded-sm bg-primary text-white text-[10px] font-medium">
          <Download size={12} />
          Export PDF
        </span>
      </div>

      <div
        className={cn(
          sheetClassName,
          'w-full aspect-[1/1.08] border border-border shadow-card',
        )}
      >
        <Sk variant="name" />
        <Sk variant="meta" />
        <Sk variant="heading" />
        <Sk variant="line" />
        <Sk variant="line" />
        <Sk variant="short" />
        <Sk variant="heading" />
        <Sk variant="line" />
        <Sk variant="short" />
      </div>

      <div className="h-1 rounded-xs bg-cream-200 overflow-hidden">
        <span
          data-progress
          className="block h-full bg-primary origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <span
        data-export-done
        className="self-center inline-flex items-center gap-1 h-6 px-2.5 rounded-full bg-surface text-success text-[11px] font-medium shadow-card opacity-0"
      >
        <Check size={12} />
        Selectable text · 1 page
      </span>
    </div>
  )
}
