import { SPINNER_DEFAULTS } from '../ui'
import type { MotionMode, SpinnerSize, SpinnerVariant } from '../ui'

export interface PlaygroundProps { motion: MotionMode; variant: SpinnerVariant; size: SpinnerSize; speed: number; paused: boolean }
export const PLAYGROUND_DEFAULTS: PlaygroundProps = { motion: 'magma', variant: SPINNER_DEFAULTS.variant, size: SPINNER_DEFAULTS.size, speed: SPINNER_DEFAULTS.speed, paused: SPINNER_DEFAULTS.paused }

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps, label: string) {
  const lines = [
    ...(p.motion === 'standard' ? [`  motion="standard"`] : []),
    ...(p.variant !== PLAYGROUND_DEFAULTS.variant ? [`  variant="${p.variant}"`] : []),
    ...(p.size !== PLAYGROUND_DEFAULTS.size ? [`  size="${p.size}"`] : []),
    ...(p.speed !== PLAYGROUND_DEFAULTS.speed ? [`  speed={${p.speed}}`] : []),
    ...(p.paused ? [`  paused`] : []),
    `  label="${label}"`,
  ]
  return [`import { MagmaSpinner } from './components/MagmaSpinner'`, ``, `<MagmaSpinner`, ...lines, `/>`].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(p, null, 2)
