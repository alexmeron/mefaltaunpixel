import { STEPPER_DEFAULTS, type MagmaStepperSize, type MotionMode } from '../ui'

export interface PlaygroundProps {
  motion: MotionMode
  size: MagmaStepperSize
  holdDelay: number
  repeatInterval: number
  dragToCount: boolean
  sensitivity: number
  inertia: number
  limitFeedback: number
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = {
  motion: 'magma', size: STEPPER_DEFAULTS.size, holdDelay: STEPPER_DEFAULTS.holdDelay, repeatInterval: STEPPER_DEFAULTS.repeatInterval, dragToCount: STEPPER_DEFAULTS.dragToCount,
  sensitivity: STEPPER_DEFAULTS.sensitivity, inertia: STEPPER_DEFAULTS.inertia, limitFeedback: STEPPER_DEFAULTS.limitFeedback,
}

/** Drag settings only matter while dragging is on, and inertia only in liquid motion (standard has none). */
const relevant = (p: PlaygroundProps): Partial<PlaygroundProps> => {
  const { sensitivity, inertia, ...rest } = p
  if (!p.dragToCount) return rest
  return p.motion === 'standard' ? { ...rest, sensitivity } : { ...rest, sensitivity, inertia }
}

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps, text: { name: string }) {
  const props = relevant(p) as Record<string, unknown>
  const lines = Object.entries(props)
    .filter(([k, v]) => v !== (PLAYGROUND_DEFAULTS as unknown as Record<string, unknown>)[k])
    .map(([k, v]) => (typeof v === 'string' ? `  ${k}="${v}"` : `  ${k}={${String(v)}}`))
  return [
    `import { MagmaStepper } from './components/MagmaStepper'`,
    ``,
    `<MagmaStepper`,
    `  label="${text.name}"`,
    `  defaultValue={${STEPPER_DEFAULTS.value}}`,
    ...lines,
    `/>`,
  ].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(relevant(p), null, 2)
