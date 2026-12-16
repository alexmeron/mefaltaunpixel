import type { CheckboxPreset, CheckboxShape, CheckboxSize } from './Checkbox.defaults'

export type CheckboxValue = boolean | 'mixed'

export interface CheckboxProps {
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
