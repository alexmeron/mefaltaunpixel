import type { PROGRESS_DEFAULTS } from './Progress.defaults'

export interface MagmaProgressProps {
  /** Progress, 0 to 100. The edge follows it with liquid inertia; at 100 the bar turns green with a wave. */
  value?: number
  /** Height of the track, in px. */
  height?: number
  fluidity?: number
  bodyMotion?: boolean
  amplitude?: number
  viscosity?: number
  surfaceTension?: number
  /** Duration of the green wave at 100%, in ms. */
  colorTransition?: number
  /** Plays the physics three times slower. */
  slowMotion?: boolean
  /** Accessible name of the progress bar. */
  label?: string
  className?: string
}

export type ProgressDefaults = typeof PROGRESS_DEFAULTS
