import { SELECT_DEFAULTS, SELECT_PRESETS } from '../Select/Select.defaults'
import type { AnimatedIconId } from '../AnimatedIcons'

/**
 * The selection of the palette is the Select's liquid highlight, so its default is the Select's Soft preset
 * (240 ms, stretch 18, viscosity 25, elasticity 12). Nothing is copied: the values are read from there.
 */
export const COMMAND_PALETTE_DEFAULTS = {
  duration: SELECT_PRESETS.soft.duration,
  stretch: SELECT_PRESETS.soft.stretch,
  viscosity: SELECT_PRESETS.soft.viscosity,
  elasticity: SELECT_PRESETS.soft.elasticity,
  maxStretch: SELECT_DEFAULTS.maxStretch,
  maxLateral: SELECT_DEFAULTS.maxLateralDeformation,
}

export interface MagmaCommand {
  id: string
  /** One of the Animated Icons. */
  icon: AnimatedIconId
  label: string
  group: string
}

export interface MagmaCommandPaletteLabels {
  /** Placeholder and accessible name of the search field. */
  placeholder: string
  empty: string
  navigate: string
  select: string
  close: string
  /** Text of the button that reopens a closed palette. */
  open: string
}
