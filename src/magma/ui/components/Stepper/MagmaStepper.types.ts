import type { MagmaStepperSize } from './Stepper.defaults'

export interface MagmaStepperProps {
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
