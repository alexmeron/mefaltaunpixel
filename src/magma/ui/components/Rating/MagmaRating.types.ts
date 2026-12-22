import type { MotionMode } from '../../foundations/motionMode'
import type { MagmaRatingColor, MagmaRatingSize, MagmaRatingVariant } from './Rating.defaults'

export interface MagmaRatingProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  /** Accessible name of the slider. */
  label: string
  variant?: MagmaRatingVariant
  value?: number
  defaultValue?: number
  /** Called when a score is confirmed (click, end of a drag or keyboard), and when the precision snaps it. */
  onValueChange?: (value: number) => void
  /** 0.5 allows half stars. */
  step?: 0.5 | 1
  size?: MagmaRatingSize
  color?: MagmaRatingColor
  /** Shows the score next to the stars. */
  showValue?: boolean
  readOnly?: boolean
  disabled?: boolean
  /** Spring stiffness (90-460). */
  stiffness?: number
  /** Spring damping (7-35). */
  damping?: number
  /** How much the stars deform and react (0-100). */
  elasticity?: number
  /** Text of the score, for the number and aria-valuetext. */
  formatValue?: (value: number) => string
  className?: string
}
