import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant =
  | 'default'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'danger-ghost'
  | 'inverse'

export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon-sm' | 'icon'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string
  icon?: ReactNode
  className?: string
  variants?: ButtonVariant
  size?: ButtonSize
  iconPosition?: 'left' | 'right'
}
