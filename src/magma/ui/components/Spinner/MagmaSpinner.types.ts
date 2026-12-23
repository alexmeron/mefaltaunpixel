import type { SpinnerSize, SpinnerVariant } from './Spinner.defaults'
import type { MotionMode } from '../../foundations/motionMode'
import type { WithNative } from '../_internal/props'

/** The props of the component itself. `MagmaSpinnerProps` adds every attribute of the native `<svg>`. */
export interface MagmaSpinnerOwnProps {
  /**
   * `magma` (the default) or `standard`. In standard the ribbon keeps a constant length and pace and does not wobble: it just travels
   * along its path. Falls back to the nearest MotionProvider.
   */
  motion?: MotionMode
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
