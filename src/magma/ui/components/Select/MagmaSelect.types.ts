import type { MotionMode } from '../../foundations/motionMode'
import type { MagmaSelectOption, MagmaSelectPreset, MagmaSelectSize, MagmaSelectVariant } from './Select.defaults'
import type { WithNative } from '../_internal/props'

/** The props of the component itself. `MagmaSelectProps` adds every attribute of the native `<div>`. */
export interface MagmaSelectOwnProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  variant?: MagmaSelectVariant
  size?: MagmaSelectSize
  /** Caption above the trigger, also its accessible name. */
  label?: string
  placeholder?: string
  /** Defaults to the colour options. */
  options?: MagmaSelectOption[]
  /** Selected value(s). Multiple takes an array. */
  value?: string | string[]
  defaultValue?: string | string[]
  onValueChange?: (value: string | string[]) => void
  searchPlaceholder?: string
  emptyLabel?: string
  clearLabel?: string
  disabled?: boolean
  clearable?: boolean
  /** Orange highlight. Off by default: the focus ring and highlight are neutral. */
  accent?: boolean
  preset?: MagmaSelectPreset
  /** Tallest the option list may be, in px. The menu also shrinks to the room the viewport leaves. */
  menuMaxHeight?: number
  liquid?: boolean
  bridge?: boolean
  stretch?: number
  viscosity?: number
  elasticity?: number
  duration?: number
  className?: string
}

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the root element. */
export type MagmaSelectProps = WithNative<MagmaSelectOwnProps, 'div'>
