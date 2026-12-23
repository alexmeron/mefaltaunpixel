import type { MotionMode } from '../../foundations/motionMode'
import type { PROGRESS_DEFAULTS } from './Progress.defaults'
import type { WithNative } from '../_internal/props'

/** The props of the component itself. `MagmaProgressProps` adds every attribute of the native `<div>`. */
export interface MagmaProgressOwnProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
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

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the root element. */
export type MagmaProgressProps = WithNative<MagmaProgressOwnProps, 'div'>
