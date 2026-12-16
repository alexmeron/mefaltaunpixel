/**
 * Global defaults of every MagmaSpinner that does not pass its own props. Single source of truth: the gallery card,
 * the detail page, its states and its examples all read from here.
 */
export type SpinnerVariant = 'infinity' | 'circular'
export type SpinnerSize = 'sm' | 'md' | 'lg' | 'xl'

/** Side of the square the spinner is drawn in, in px. */
export const SPINNER_SIZES: Record<SpinnerSize, number> = { sm: 16, md: 24, lg: 32, xl: 48 }

export const SPINNER_DEFAULTS = {
  variant: 'infinity' as SpinnerVariant,
  size: 'md' as SpinnerSize,
  /** Multiplier of the reference's pace (1.65 s per lap). */
  speed: 1,
  paused: false,
  color: 'currentColor',
}

export const SPINNER_SPEED = { min: 0.5, max: 2, step: 0.1 }
