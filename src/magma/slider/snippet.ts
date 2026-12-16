import { SLIDER_DEFAULTS, SLIDER_INTERACTION_DEFAULTS, type SliderVariant } from '../ui'
import type { LiquidConfig } from './presets'

export type Interaction = { [K in keyof typeof SLIDER_INTERACTION_DEFAULTS]: boolean }
export type SliderValue = number | [number, number]

/** Everything the playground can change about the component, apart from the liquid physics. */
export interface PlaygroundProps {
  variant: SliderVariant
  label: string
  unit: string
  min: number
  max: number
  step: number
  value: SliderValue
  disabled: boolean
  accent: boolean
  /** [minimum, maximum]; single-handle variants only use the first. */
  locked: [boolean, boolean]
}

const fmt = (v: SliderValue) => (Array.isArray(v) ? `[${v[0]}, ${v[1]}]` : String(v))

/** React code for the current playground, using the real Slider API. Only what differs from the defaults is written. */
export function buildSnippet(p: PlaygroundProps, interaction: Interaction, liquid: LiquidConfig) {
  const lines = [
    `import { Slider } from './components/Slider'`,
    ``,
    `<Slider`,
    ...(p.variant !== 'default' ? [`  variant="${p.variant}"`] : []),
    `  label="${p.label}"`,
    ...(p.unit ? [`  unit="${p.unit}"`] : []),
    ...(p.min !== 0 ? [`  min={${p.min}}`] : []),
    ...(p.max !== 100 ? [`  max={${p.max}}`] : []),
    ...(p.step !== 1 ? [`  step={${p.step}}`] : []),
    `  defaultValue={${fmt(p.value)}}`,
    ...(p.variant === 'range' ? (p.locked[0] || p.locked[1] ? [`  defaultLocked={[${p.locked[0]}, ${p.locked[1]}]}`] : []) : p.locked[0] ? [`  defaultLocked`] : []),
    ...(p.disabled ? [`  disabled`] : []),
    ...(p.accent ? [`  accent`] : []),
    ...(Object.keys(SLIDER_INTERACTION_DEFAULTS) as (keyof Interaction)[])
      .filter((k) => interaction[k] !== SLIDER_INTERACTION_DEFAULTS[k])
      .map((k) => `  ${k}={${interaction[k]}}`),
    liquid.liquid ? `  liquid` : `  liquid={false}`,
    ...(Object.keys(SLIDER_DEFAULTS) as (keyof LiquidConfig)[])
      .filter((k) => k !== 'liquid')
      .map((k) => `  ${k}={${liquid[k]}}`),
    `/>`,
  ]
  return lines.join('\n')
}

export const buildJson = (p: PlaygroundProps, interaction: Interaction, liquid: LiquidConfig) =>
  JSON.stringify({ ...p, ...interaction, ...liquid }, null, 2)
