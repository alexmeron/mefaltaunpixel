import type { SpinnerSize, SpinnerVariant } from './Spinner.defaults'

export interface MagmaSpinnerProps {
  variant?: SpinnerVariant
  size?: SpinnerSize
  /** Multiplier of the reference's pace. */
  speed?: number
  paused?: boolean
  /** Any CSS colour. Defaults to the text colour around it. */
  color?: string
  /** Accessible name. Without it the spinner is decorative (hidden from assistive technology). */
  label?: string
  className?: string
}
