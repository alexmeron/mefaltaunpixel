import type { MotionMode } from '../../foundations/motionMode'
import type { ReactNode } from 'react'
import type { WithNative } from '../_internal/props'
import type { MagmaInputLabelMode, MagmaInputSize, MagmaInputState } from './Input.defaults'

/** The props of the field itself. `MagmaInputProps` adds every attribute of the native `<input>`. */
export interface MagmaInputOwnProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  size?: MagmaInputSize
  state?: MagmaInputState
  /** Caption above the field, also its accessible name. */
  label?: string
  /** Where the label lives. Floating (default) hides the placeholder, as the label takes its place. */
  labelMode?: MagmaInputLabelMode
  /** Help text under the field. In the error and success states it carries the message. */
  description?: string
  placeholder?: string
  type?: string
  name?: string
  /** Icon before the text. */
  leading?: ReactNode
  /** Icon after the text. The error and success states show their own icon instead. */
  trailing?: ReactNode
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  clearable?: boolean
  clearLabel?: string
  /** Shows "n/max" under the field and enforces the max. */
  counter?: boolean
  maxLength?: number
  disabled?: boolean
  readOnly?: boolean
  /** Orange focus. Off by default: the focus is neutral. */
  accent?: boolean
  'aria-label'?: string
  className?: string
}

/** Native `<input>` attributes (`id`, `required`, `autoComplete`, `onBlur`, `data-*`…) and `ref` go to the input element; `className` stays on the field. */
export type MagmaInputProps = WithNative<MagmaInputOwnProps, 'input'>
