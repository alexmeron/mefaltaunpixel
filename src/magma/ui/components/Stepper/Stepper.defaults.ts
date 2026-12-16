/**
 * Global defaults of every MagmaStepper that does not pass its own props. Single source of truth: the
 * gallery card and the detail page both read from here. Values are the reference's, untouched.
 */
export type MagmaStepperSize = 'sm' | 'md' | 'lg' | 'xl'

export const STEPPER_DEFAULTS = {
  value: 2,
  min: 0,
  max: 99,
  step: 1,
  /** Milliseconds a button is held before it starts repeating. */
  holdDelay: 400,
  /** Milliseconds between repeats while holding. */
  repeatInterval: 80,
  /** Drag the number vertically to count. */
  dragToCount: true,
  /** Pixels of drag per step. */
  sensitivity: 12,
  /** 0-100. How far the count keeps gliding after a flick. */
  inertia: 30,
  /** Milliseconds of the nudge when a limit is hit. */
  limitFeedback: 140,
  size: 'md' as MagmaStepperSize,
}
