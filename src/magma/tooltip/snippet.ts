import { TOOLTIP_DEFAULTS, TOOLTIP_PRESETS, type MagmaTooltipPhysics, type MagmaTooltipVariant } from '../ui'

/** Everything the playground changes about the component, apart from the physics. */
export interface PlaygroundProps {
  variant: MagmaTooltipVariant
  offset: number
  delay: number
  shared: boolean
  accent: boolean
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = {
  variant: TOOLTIP_DEFAULTS.variant, offset: TOOLTIP_DEFAULTS.offset, delay: TOOLTIP_DEFAULTS.delay,
  shared: TOOLTIP_DEFAULTS.shared, accent: TOOLTIP_DEFAULTS.accent,
}
export const PHYSICS_DEFAULTS: MagmaTooltipPhysics = { ...TOOLTIP_PRESETS[TOOLTIP_DEFAULTS.preset] }

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps, physics: MagmaTooltipPhysics, matched: string | null) {
  const lines = [
    `import { MagmaTooltip } from './components/MagmaTooltip'`,
    ``,
    `<MagmaTooltip`,
    `  aria-label="Tools"`,
    ...(p.variant !== TOOLTIP_DEFAULTS.variant ? [`  variant="${p.variant}"`] : []),
    ...(p.offset !== TOOLTIP_DEFAULTS.offset ? [`  offset={${p.offset}}`] : []),
    ...(p.delay !== TOOLTIP_DEFAULTS.delay ? [`  delay={${p.delay}}`] : []),
    ...(!p.shared ? [`  shared={false}`] : []),
    ...(p.accent ? [`  accent`] : []),
  ]
  if (matched) {
    if (matched !== TOOLTIP_DEFAULTS.preset) lines.push(`  preset="${matched}"`)
  } else {
    const base = TOOLTIP_PRESETS[physics.preset]
    lines.push(`  preset="${physics.preset}"`)
    ;(['duration', 'stretch', 'viscosity', 'elasticity', 'arrowStretch', 'magnetism'] as const)
      .filter((k) => physics[k] !== base[k])
      .forEach((k) => lines.push(`  ${k}={${physics[k]}}`))
  }
  lines.push(`/>`)
  return lines.join('\n')
}

export const buildJson = (p: PlaygroundProps, physics: MagmaTooltipPhysics) => JSON.stringify({ ...p, ...physics }, null, 2)
