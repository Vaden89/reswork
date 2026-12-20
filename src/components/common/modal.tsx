import { Dialog } from '@base-ui/react'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'

type ModalWidth = 'sm' | 'md' | 'lg' | 'xl' | 'full'

const widthClasses: Record<ModalWidth, string> = {
  sm: 'md:w-1/4',
  md: 'md:w-2/5 md:min-w-[32rem]',
  lg: 'md:w-2/3',
  xl: 'md:w-3/4',
  full: 'md:w-full',
}

interface ModalProps {
  children: ReactNode
  trigger: ReactNode
  title?: string
  description?: string
  footer?: ReactNode
  width?: ModalWidth
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function Modal({
  children,
  trigger,
  title,
  description,
  footer,
  width = 'md',
  open,
  onOpenChange,
}: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-(--z-modal) h-dvh bg-overlay transition-opacity duration-(--duration-fast) data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          className={`fixed top-1/2 left-1/2 z-(--z-modal) flex flex-col gap-6 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-2rem)] overflow-y-auto -translate-x-1/2 -translate-y-1/2 bg-surface shadow-overlay rounded-overlay p-6 sm:p-8 w-full transition-[scale,opacity] duration-(--duration-base) ease-out-quint data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 ${widthClasses[width]}`}
        >
          <div className="w-full flex items-start justify-between">
            <div className="flex flex-col gap-1">
              {title && (
                <Dialog.Title className="text-heading-3 font-semibold">
                  {title}
                </Dialog.Title>
              )}
              {description && (
                <Dialog.Description className="text-sm text-secondary">
                  {description}
                </Dialog.Description>
              )}
            </div>
            <Dialog.Close
              aria-label="Close"
              className="-mt-1 -mr-2 flex size-8 shrink-0 items-center justify-center rounded-control text-secondary transition-colors hover:bg-surface-hover hover:text-primary"
            >
              <X size={18} />
            </Dialog.Close>
          </div>
          <div className="flex flex-col gap-4">{children}</div>
          {footer && <div>{footer}</div>}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
