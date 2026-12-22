import type { MotionMode } from '../../foundations/motionMode'
import type { MagmaStepperSize } from './Stepper.defaults'

export interface MagmaStepperProps {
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
