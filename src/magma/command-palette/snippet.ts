import { COMMAND_PALETTE_DEFAULTS as D, type MotionMode } from '../ui'

export interface PlaygroundProps { motion: MotionMode; duration: number; stretch: number; viscosity: number; elasticity: number }

export const PLAYGROUND_DEFAULTS: PlaygroundProps = { motion: 'magma', duration: D.duration, stretch: D.stretch, viscosity: D.viscosity, elasticity: D.elasticity }

/** React code for the current playground. Only what differs from the Soft preset is written. */
export function buildSnippet(p: PlaygroundProps) {
  // The liquid values mean nothing in standard motion, so they are not written there.
  const relevant = (Object.keys(p) as (keyof PlaygroundProps)[]).filter((k) => k === 'motion' || p.motion === 'magma')
  const changed = relevant.filter((k) => p[k] !== PLAYGROUND_DEFAULTS[k]).map((k) => k === 'motion' ? `  motion="${p.motion}"` : `  ${k}={${p[k]}}`)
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
