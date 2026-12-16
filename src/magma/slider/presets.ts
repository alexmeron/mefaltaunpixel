import { SLIDER_DEFAULTS } from '../ui'

export interface LiquidConfig {
  liquid: boolean
  amplitude: number
  viscosity: number
  stiffness: number
  damping: number
  mass: number
  velocityRef: number
}

export type PresetId = 'original' | 'magma' | 'exaggerated'

export const PRESETS: Record<PresetId, LiquidConfig> = {
  // The first, pre-Magma tuning.
  original: { liquid: true, amplitude: 16, viscosity: 0.45, stiffness: 220, damping: 18, mass: 0.8, velocityRef: 900 },
  // The global default of every Slider (Slider.defaults.ts). Nothing is duplicated here.
  magma: { ...SLIDER_DEFAULTS },
  exaggerated: { liquid: true, amplitude: 65, viscosity: 0.65, stiffness: 95, damping: 9, mass: 1.5, velocityRef: 250 },
}

export const PRESET_LABELS: { value: PresetId; label: string }[] = [
  { value: 'original', label: 'Original' },
  { value: 'magma', label: 'Magma' },
  { value: 'exaggerated', label: 'Exaggerated' },
]

export const matchPreset = (config: LiquidConfig): PresetId | null =>
  (Object.keys(PRESETS) as PresetId[]).find((id) => {
    const p = PRESETS[id]
    return (Object.keys(p) as (keyof LiquidConfig)[]).every((k) => p[k] === config[k])
  }) ?? null

export const INITIAL_VALUE = 55
