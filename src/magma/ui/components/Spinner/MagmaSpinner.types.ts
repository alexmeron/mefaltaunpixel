import type { SpinnerSize, SpinnerVariant } from './Spinner.defaults'
import type { WithNative } from '../_internal/props'

/** The props of the component itself. `MagmaSpinnerProps` adds every attribute of the native `<svg>`. */
export interface MagmaSpinnerOwnProps {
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

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the root element. */
export type MagmaSpinnerProps = WithNative<MagmaSpinnerOwnProps, 'svg'>
