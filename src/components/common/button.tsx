import type {
  ButtonProps,
  ButtonSize,
  ButtonVariant,
} from '#/types/button.type'
import { cn } from '#/utils/cn'

const variantClasses: Record<ButtonVariant, string> = {
  default: 'bg-primary text-white hover:bg-primary-hover',
  outline:
    'border border-primary bg-transparent text-primary hover:bg-surface-hover',
  ghost:
    'bg-transparent text-secondary hover:bg-surface-hover hover:text-primary',
  danger:
    'border border-danger bg-transparent text-danger hover:bg-danger-soft',
  'danger-ghost': 'bg-transparent text-danger hover:bg-danger-soft',
  inverse: 'bg-white text-primary hover:bg-surface-hover',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 gap-1.5 text-sm',
  md: 'h-10 px-4 gap-2 text-sm',
  lg: 'h-12 px-6 gap-2 text-base',
  'icon-sm': 'size-8',
  icon: 'size-10',
}

export const Button = ({
  text,
  icon,
  iconPosition = 'right',
  variants: variant = 'default',
  size = 'md',
  className,
  disabled,
  onClick,
  type = 'button',
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={buttonStyles({ variant, size, className })}
      onClick={onClick}
      {...props}
    >
      {iconPosition === 'left' && icon}
      {text}
      {iconPosition === 'right' && icon}
    </button>
  )
}

/**
 * Button classes without the element, for styling a router <Link> as a button
 * instead of nesting a <button> inside an <a>.
 */
export function buttonStyles({
  variant = 'default',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} = {}) {
  return cn(
    'inline-flex w-fit shrink-0 items-center justify-center rounded-control font-medium whitespace-nowrap transition-colors duration-(--duration-fast) disabled:cursor-not-allowed disabled:opacity-60 disabled:pointer-events-none',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )
}
