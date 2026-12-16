/** Global defaults of every Magma Checkbox that does not pass its own props. Single source of truth. */
export type CheckboxSize = 'sm' | 'md' | 'lg' | 'xl'
export type CheckboxShape = 'square' | 'rounded' | 'circle'
export type CheckboxPreset = 'flat' | 'soft' | 'magma'

/** Edge of the box in px, and corner radius in the 24-unit SVG grid. */
export const CHECKBOX_SIZES: Record<CheckboxSize, number> = { sm: 17, md: 21, lg: 26, xl: 34 }
export const CHECKBOX_RADII: Record<CheckboxShape, number> = { square: 2, rounded: 6, circle: 12 }

export interface CheckboxPhysics {
  preset: CheckboxPreset
  liquid: boolean
  animated: boolean
  press: boolean
  /** ms */
  duration: number
  /** % */
  viscosity: number
  elasticity: number
  amplitude: number
  pressure: number
}

export const CHECKBOX_PRESETS: Record<CheckboxPreset, CheckboxPhysics> = {
  flat: { preset: 'flat', liquid: false, animated: false, press: false, duration: 140, viscosity: 0, elasticity: 0, amplitude: 0, pressure: 0 },
  soft: { preset: 'soft', liquid: true, animated: true, press: true, duration: 320, viscosity: 32, elasticity: 20, amplitude: 35, pressure: 25 },
  magma: { preset: 'magma', liquid: true, animated: true, press: true, duration: 480, viscosity: 58, elasticity: 43, amplitude: 72, pressure: 48 },
}

export const CHECKBOX_DEFAULTS = {
  ...CHECKBOX_PRESETS.soft,
  size: 'md' as CheckboxSize,
  shape: 'rounded' as CheckboxShape,
  preset: 'soft' as CheckboxPreset,
  disabled: false,
  accent: false,
}

export const matchCheckboxPreset = (p: Omit<CheckboxPhysics, 'preset'>): CheckboxPreset | null =>
  (Object.keys(CHECKBOX_PRESETS) as CheckboxPreset[]).find((id) => {
    const s = CHECKBOX_PRESETS[id]
    return (['liquid', 'animated', 'press', 'duration', 'viscosity', 'elasticity', 'amplitude', 'pressure'] as const).every((k) => s[k] === p[k])
  }) ?? null
