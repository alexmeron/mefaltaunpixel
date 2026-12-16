import { SELECT_DEFAULTS, SELECT_PRESETS, type MagmaSelectPhysics, type MagmaSelectSize, type MagmaSelectVariant } from '../ui'

/** Everything the playground changes about the component, apart from the physics. */
export interface PlaygroundProps {
  variant: MagmaSelectVariant
  size: MagmaSelectSize
  label: string
  placeholder: string
  disabled: boolean
  clearable: boolean
  accent: boolean
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = {
  variant: SELECT_DEFAULTS.variant, size: SELECT_DEFAULTS.size, label: 'Color', placeholder: 'Select a color',
  disabled: SELECT_DEFAULTS.disabled, clearable: SELECT_DEFAULTS.clearable, accent: SELECT_DEFAULTS.accent,
}
export const PHYSICS_DEFAULTS: MagmaSelectPhysics = { ...SELECT_PRESETS[SELECT_DEFAULTS.preset] }

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps, physics: MagmaSelectPhysics, matched: string | null) {
  const multi = p.variant === 'multiple'
  const lines = [
    `import { MagmaSelect } from './components/MagmaSelect'`,
    ``,
    `<MagmaSelect`,
    ...(p.variant !== SELECT_DEFAULTS.variant ? [`  variant="${p.variant}"`] : []),
    ...(p.size !== SELECT_DEFAULTS.size ? [`  size="${p.size}"`] : []),
    `  label="${p.label}"`,
    `  placeholder="${p.placeholder}"`,
    `  options={colors}`,
    multi ? `  defaultValue={['graphite', 'magma']}` : `  defaultValue="graphite"`,
    ...(p.disabled ? [`  disabled`] : []),
    ...(!p.clearable ? [`  clearable={false}`] : []),
    ...(p.accent ? [`  accent`] : []),
  ]
  if (matched) {
    if (matched !== SELECT_DEFAULTS.preset) lines.push(`  preset="${matched}"`)
  } else {
    const base = SELECT_PRESETS[physics.preset]
    lines.push(`  preset="${physics.preset}"`)
    ;(['liquid', 'bridge', 'stretch', 'viscosity', 'elasticity', 'duration'] as const)
      .filter((k) => physics[k] !== base[k])
      .forEach((k) => lines.push(`  ${k}={${physics[k]}}`))
  }
  lines.push(`/>`)
  return lines.join('\n')
}

export const buildJson = (p: PlaygroundProps, physics: MagmaSelectPhysics) => JSON.stringify({ ...p, ...physics }, null, 2)
