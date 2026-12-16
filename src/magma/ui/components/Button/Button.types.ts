import type { ComponentProps, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'

interface ButtonBase extends Omit<ComponentProps<'button'>, 'children' | 'color'> {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Shows a spinner and blocks interaction without changing the button's width. */
  loading?: boolean
  fullWidth?: boolean
}

export interface ButtonLabelProps extends ButtonBase {
  iconOnly?: false
  children: ReactNode
  startIcon?: ReactNode
  endIcon?: ReactNode
}

/** Icon-only buttons must carry an accessible name. */
export interface ButtonIconOnlyProps extends ButtonBase {
  iconOnly: true
  children: ReactNode
  'aria-label': string
  startIcon?: never
  endIcon?: never
}

export type ButtonProps = ButtonLabelProps | ButtonIconOnlyProps
