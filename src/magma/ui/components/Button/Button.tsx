import { Button as BaseButton } from '@base-ui/react/button'
import { LoaderCircle } from 'lucide-react'
import { motion } from 'motion/react'
import { motionTokens } from '../../foundations/motion'
import type { ButtonProps } from './Button.types'
import styles from './Button.module.css'

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  iconOnly = false,
  startIcon,
  endIcon,
  disabled = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  const inert = disabled || loading
  const classes = className ? `${styles.root} ${className}` : styles.root

  return (
    <BaseButton
      {...rest}
      disabled={inert}
      // Stay focusable while loading so keyboard users don't lose their place.
      focusableWhenDisabled={loading && !disabled}
      aria-busy={loading || undefined}
      className={classes}
      data-variant={variant}
      data-size={size}
      data-loading={loading || undefined}
      data-icon-only={iconOnly || undefined}
      data-full-width={fullWidth || undefined}
      render={
        <motion.button
          whileTap={inert ? undefined : { scale: motionTokens.buttonPress.scale }}
          transition={motionTokens.buttonPress.transition}
        />
      }
    >
      {/* Content stays in flow while loading, so the width never changes. */}
      <span className={styles.content}>
        {startIcon}
        {children}
        {endIcon}
      </span>
      <span className={styles.spinner} aria-hidden>
        <LoaderCircle strokeWidth={2.25} />
      </span>
    </BaseButton>
  )
}
