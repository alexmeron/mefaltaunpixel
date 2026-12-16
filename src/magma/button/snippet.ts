import {
  LIQUID_BUTTON_DEFAULTS, LIQUID_FLAGS, LIQUID_PHYSICS_DEFAULTS, LIQUID_RELEVANT,
  type LiquidButtonSize, type LiquidButtonVariant, type LiquidOutcome, type LiquidPhysics,
} from '../ui'

export interface PlaygroundProps extends LiquidPhysics {
  variant: LiquidButtonVariant
  size: LiquidButtonSize
  outcome: LiquidOutcome
  semantic: boolean
  autoReset: boolean
  percentage: boolean
  accent: boolean
  slow: boolean
  disabled: boolean
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = { ...LIQUID_BUTTON_DEFAULTS, ...LIQUID_PHYSICS_DEFAULTS, disabled: false }

/** Only what the selected interaction reads. */
export function relevant(p: PlaygroundProps) {
  const out: Record<string, unknown> = { variant: p.variant, size: p.size }
  for (const k of LIQUID_FLAGS[p.variant]) out[k] = p[k]
  for (const k of LIQUID_RELEVANT[p.variant]) out[k] = p[k]
  if (p.disabled) out.disabled = true
  return out
}

const DEFAULTS: Record<string, unknown> = { ...PLAYGROUND_DEFAULTS }

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps, label: string) {
  const props = relevant(p)
  const lines = Object.entries(props)
    .filter(([k, v]) => k !== 'variant' && v !== DEFAULTS[k])
    .map(([k, v]) => (typeof v === 'string' ? `  ${k}="${v}"` : v === true ? `  ${k}` : `  ${k}={${String(v)}}`))
  return [
    `import { LiquidButton } from './components/LiquidButton'`,
    ``,
    `<LiquidButton`,
    `  variant="${p.variant}"`,
    `  labels={{ idle: '${label}' }}`,
    ...lines,
    `/>`,
  ].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(relevant(p), null, 2)
