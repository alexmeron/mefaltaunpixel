import { COMMAND_PALETTE_DEFAULTS as D } from '../ui'

export interface PlaygroundProps { duration: number; stretch: number; viscosity: number; elasticity: number }

export const PLAYGROUND_DEFAULTS: PlaygroundProps = { duration: D.duration, stretch: D.stretch, viscosity: D.viscosity, elasticity: D.elasticity }

/** React code for the current playground. Only what differs from the Soft preset is written. */
export function buildSnippet(p: PlaygroundProps) {
  const changed = (Object.keys(p) as (keyof PlaygroundProps)[]).filter((k) => p[k] !== PLAYGROUND_DEFAULTS[k]).map((k) => `  ${k}={${p[k]}}`)
  return [
    `import { MagmaCommandPalette } from './components/MagmaCommandPalette'`,
    ``,
    `<MagmaCommandPalette`,
    `  commands={commands}`,
    `  labels={labels}`,
    ...changed,
    `  onExecute={(command) => run(command.id)}`,
    `/>`,
  ].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(p, null, 2)
