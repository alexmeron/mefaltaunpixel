import type { MotionMode } from '../../foundations/motionMode'
import type { ReactNode, Ref } from 'react'
import type { WithNative } from '../_internal/props'
import type { LiquidPhysicsParams } from './liquidPhysics'

export type SwitchSize = 'sm' | 'md' | 'lg' | 'xl'

/** Liquid Physics 02 parameters. Every one defaults to the Magma preset. */
/** The props of the switch itself. `SwitchProps` adds every attribute of the native `<button>`. */
export interface SwitchOwnProps extends Partial<LiquidPhysicsParams> {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  size?: SwitchSize
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  /** Fills with the brand accent instead of the neutral tone. */
  accent?: boolean
  /** Playback speed: 1 is normal, 0.3 is slow motion. */
  timeScale?: number
  /** Called every frame of a move, without re-rendering: `velocity` in px/s, `curvature` in px. */
  onLiquidUpdate?: (state: { velocity: number; curvature: number }) => void
  /** Imperative control, for the surface preview. */
  controlRef?: Ref<SwitchHandle>
  name?: string
  /** Marks the switch as required in a form. */
  required?: boolean
  /** Visible label. Without one, pass `aria-label`. */
  label?: ReactNode
  'aria-label'?: string
  className?: string
}

/** `data-*`, `aria-*`, `ref` and events go to the switch button. `id`, `name`, `required` and `value` go to its hidden form input, so `<label htmlFor>` works. `className` goes to the label when there is one. */
export type SwitchProps = WithNative<SwitchOwnProps, 'button'>

export interface SwitchHandle {
  /** Freezes the surface bulged by `value` (-100 to 100) at the middle of the track. */
  preview: (value: number) => void
  /** Releases the preview: the liquid settles back. */
  resume: () => void
}
