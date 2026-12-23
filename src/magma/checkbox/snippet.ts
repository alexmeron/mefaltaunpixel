import { CHECKBOX_DEFAULTS, CHECKBOX_PRESETS, type MotionMode, type CheckboxPhysics, type CheckboxShape, type CheckboxSize } from '../ui'

export interface PlaygroundProps { size: CheckboxSize; shape: CheckboxShape; disabled: boolean; accent: boolean; motion: MotionMode }
export const PLAYGROUND_DEFAULTS: PlaygroundProps = { motion: 'magma', size: CHECKBOX_DEFAULTS.size, shape: CHECKBOX_DEFAULTS.shape, disabled: CHECKBOX_DEFAULTS.disabled, accent: CHECKBOX_DEFAULTS.accent }
export const PHYSICS_DEFAULTS: CheckboxPhysics = { ...CHECKBOX_PRESETS[CHECKBOX_DEFAULTS.preset] }

/** React code for the playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps, physics: CheckboxPhysics, matched: string | null) {
  const lines = [
    `import { Checkbox } from './components/Checkbox'`, ``, `<Checkbox`,
    `  label="Motion"`, `  defaultChecked`,
    ...(p.size !== CHECKBOX_DEFAULTS.size ? [`  size="${p.size}"`] : []),
    ...(p.shape !== CHECKBOX_DEFAULTS.shape ? [`  shape="${p.shape}"`] : []),
    ...(p.disabled ? [`  disabled`] : []),
    ...(p.accent ? [`  accent`] : []),
    ...(p.motion === 'standard' ? [`  motion="standard"`] : []),
  ]
  // The liquid physics mean nothing in standard motion.
  if (p.motion === 'standard') { /* nothing else to write */ }
  else if (matched) {
    if (matched !== CHECKBOX_DEFAULTS.preset) lines.push(`  preset="${matched}"`)
  } else {
    const base = CHECKBOX_PRESETS[physics.preset]
    lines.push(`  preset="${physics.preset}"`)
    ;(['liquid', 'animated', 'press', 'duration', 'viscosity', 'elasticity', 'amplitude', 'pressure'] as const)
      .filter((k) => physics[k] !== base[k]).forEach((k) => lines.push(`  ${k}={${physics[k]}}`))
  }
  lines.push(`/>`)
  return lines.join('\n')
}
export const buildJson = (p: PlaygroundProps, physics: CheckboxPhysics) => JSON.stringify(p.motion === 'standard' ? p : { ...p, ...physics }, null, 2)
