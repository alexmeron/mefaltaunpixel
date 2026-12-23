import type { MotionMode } from '../../foundations/motionMode'
import type { WithNative } from '../_internal/props'
import type { CheckboxPreset, CheckboxShape, CheckboxSize } from './Checkbox.defaults'

export type CheckboxValue = boolean | 'mixed'

/** The props of the checkbox itself. `CheckboxProps` adds every attribute of the native `<input>`. */
export interface CheckboxOwnProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  /** Visible label. Without it, pass `aria-label`. */
  label?: string
  'aria-label'?: string
  checked?: CheckboxValue
  defaultChecked?: CheckboxValue
  onCheckedChange?: (checked: boolean) => void
  size?: CheckboxSize
  shape?: CheckboxShape
  disabled?: boolean
  /** Orange fill. Off by default: the fill is neutral. */
  accent?: boolean
  preset?: CheckboxPreset
  liquid?: boolean
  animated?: boolean
  press?: boolean
  duration?: number
  viscosity?: number
  elasticity?: number
  amplitude?: number
  pressure?: number
  className?: string
}

/** `id`, `name`, `value`, `required`, `ref`, `data-*` and events go to the `<input>`; `className` stays on the label. */
export type CheckboxProps = WithNative<CheckboxOwnProps, 'input'>
