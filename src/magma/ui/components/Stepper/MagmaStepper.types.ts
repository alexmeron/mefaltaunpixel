import type { MotionMode } from '../../foundations/motionMode'
import type { MagmaStepperSize } from './Stepper.defaults'
import type { WithNative } from '../_internal/props'

/** The props of the component itself. `MagmaStepperProps` adds every attribute of the native `<div>`. */
export interface MagmaStepperOwnProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  holdDelay?: number
  repeatInterval?: number
  dragToCount?: boolean
  sensitivity?: number
  inertia?: number
  limitFeedback?: number
  size?: MagmaStepperSize
  disabled?: boolean
  /** Accessible name of the number, e.g. "Guests". */
  label: string
  decrementLabel?: string
  incrementLabel?: string
  className?: string
}

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the root element. */
export type MagmaStepperProps = WithNative<MagmaStepperOwnProps, 'div'>
