/**
 * Global defaults of every MagmaSelect that does not pass its own props. Single source of truth:
 * the gallery card, the detail page, its Variants and the Gummy Friends demo all read from here.
 */
export type MagmaSelectVariant = 'default' | 'searchable' | 'multiple' | 'grouped'
export type MagmaSelectSize = 'sm' | 'md' | 'lg'
export type MagmaSelectPreset = 'flat' | 'soft' | 'magma'

export interface MagmaSelectPhysics {
  /** Flat has no liquid motion at all; Soft is the default; Magma is the most exaggerated. */
  preset: MagmaSelectPreset
  liquid: boolean
  bridge: boolean
  /** % */
  stretch: number
  /** % */
  viscosity: number
  /** % */
  elasticity: number
  /** ms */
  duration: number
}

export const SELECT_DEFAULTS = {
  variant: 'default' as MagmaSelectVariant,
  size: 'md' as MagmaSelectSize,
  preset: 'soft' as MagmaSelectPreset,
  stretch: 18,
  viscosity: 25,
  elasticity: 12,
  duration: 240,
  /** Soft cap of the highlight's vertical overshoot, in px. */
  maxStretch: 6,
  /** Soft cap of the highlight's lateral deformation, in px. */
  maxLateralDeformation: 1.5,
  liquid: true,
  bridge: true,
  disabled: false,
  clearable: true,
  accent: false,
} as const

/** [stretch, viscosity, elasticity, duration] of each preset, as in the reference. */
export const SELECT_PRESETS: Record<MagmaSelectPreset, MagmaSelectPhysics> = {
  flat: { preset: 'flat', liquid: false, bridge: false, stretch: 0, viscosity: 0, elasticity: 0, duration: 120 },
  soft: { preset: 'soft', liquid: true, bridge: true, stretch: 18, viscosity: 25, elasticity: 12, duration: 240 },
  magma: { preset: 'magma', liquid: true, bridge: true, stretch: 36, viscosity: 38, elasticity: 22, duration: 320 },
}

/** The preset a physics configuration equals, or null when it has been customised. */
export const matchSelectPreset = (p: Omit<MagmaSelectPhysics, 'preset'>): MagmaSelectPreset | null =>
  (Object.keys(SELECT_PRESETS) as MagmaSelectPreset[]).find((id) => {
    const s = SELECT_PRESETS[id]
    return s.liquid === p.liquid && s.bridge === p.bridge && s.stretch === p.stretch && s.viscosity === p.viscosity
      && s.elasticity === p.elasticity && s.duration === p.duration
  }) ?? null

export interface MagmaSelectOption {
  value: string
  label: string
  /** Colour indicator. */
  color?: string
  /** Group heading, for the grouped variant. */
  group?: string
}

/** The colour options of the reference, with its three groups. */
const COLORS: [string, string, string][] = [
  ['Graphite', '#96969f', 'Neutral'], ['Pearl', '#e4e1d9', 'Neutral'], ['Basalt', '#555661', 'Neutral'],
  ['Magma', '#ff602c', 'Warm'], ['Ember', '#e64754', 'Warm'], ['Amber', '#edb349', 'Warm'],
  ['Sage', '#82b69a', 'Cool'], ['Ocean', '#558eee', 'Cool'], ['Iris', '#a887ea', 'Cool'], ['Glacier', '#7ad7de', 'Cool'],
]
export const COLOR_OPTIONS: MagmaSelectOption[] = COLORS.map(([label, color, group]) => ({ value: label.toLowerCase(), label, color, group }))
