import { SWITCH_DEFAULTS, type LiquidPhysicsParams, type MotionMode, type SwitchSize } from '../ui'

export interface SwitchPlayground {
  size: SwitchSize
  label: string
  checked: boolean
  disabled: boolean
  accent: boolean
  motion: MotionMode
}

export type SwitchMotionConfig = LiquidPhysicsParams

const MOTION_KEYS = ['amplitude', 'viscosity', 'stiffness', 'damping', 'mass', 'velocityRef', 'adhesion', 'impact', 'tension', 'asymmetry'] as const

/** React code for the current playground, using the real Switch API. Only what differs from the defaults is written. */
export function buildSnippet(p: SwitchPlayground, motion: SwitchMotionConfig) {
  return [
    `import { Switch } from './components/Switch'`,
    ``,
    `<Switch`,
    ...(p.size !== 'md' ? [`  size="${p.size}"`] : []),
    p.label ? `  label="${p.label}"` : `  aria-label="Switch"`,
    ...(p.checked ? [`  defaultChecked`] : []),
    ...(p.disabled ? [`  disabled`] : []),
    ...(p.accent ? [`  accent`] : []),
    ...(p.motion === 'standard' ? [`  motion="standard"`] : []),
    // The liquid physics mean nothing in standard motion.
    ...(p.motion === 'standard' ? [] : MOTION_KEYS).filter((k) => motion[k] !== SWITCH_DEFAULTS[k]).map((k) => `  ${k}={${motion[k]}}`),
    `/>`,
  ].join('\n')
}

export const buildJson = (p: SwitchPlayground, motion: SwitchMotionConfig) =>
  JSON.stringify(p.motion === 'standard' ? { motion: p.motion, accent: p.accent } : { ...motion, accent: p.accent, effect: SWITCH_DEFAULTS.effect }, null, 2)
