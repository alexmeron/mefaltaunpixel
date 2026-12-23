import { PROGRESS_DEFAULTS as D, type MotionMode } from '../ui'

export interface PlaygroundProps { motion: MotionMode; fluidity: number; bodyMotion: boolean; amplitude: number; viscosity: number; surfaceTension: number; slowMotion: boolean }
export const PLAYGROUND_DEFAULTS: PlaygroundProps = {
  motion: 'magma', fluidity: D.fluidity, bodyMotion: D.bodyMotion, amplitude: D.amplitude, viscosity: D.viscosity, surfaceTension: D.surfaceTension, slowMotion: false,
}

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps, value: number, label: string) {
  const lines = [
    `  value={${Math.round(value)}}`,
    ...(p.motion === 'standard' ? [`  motion="standard"`] : []),
    // The liquid values mean nothing in standard motion.
    ...(p.motion === 'standard' ? [] : [
      ...(p.fluidity !== D.fluidity ? [`  fluidity={${p.fluidity}}`] : []),
      ...(p.bodyMotion !== D.bodyMotion ? [`  bodyMotion={${p.bodyMotion}}`] : []),
      ...(p.amplitude !== D.amplitude ? [`  amplitude={${p.amplitude}}`] : []),
      ...(p.viscosity !== D.viscosity ? [`  viscosity={${p.viscosity}}`] : []),
      ...(p.surfaceTension !== D.surfaceTension ? [`  surfaceTension={${p.surfaceTension}}`] : []),
    ]),
    ...(p.slowMotion ? [`  slowMotion`] : []),
    `  label="${label}"`,
  ]
  return [`import { MagmaProgress } from './components/MagmaProgress'`, ``, `<MagmaProgress`, ...lines, `/>`].join('\n')
}

export const buildJson = (p: PlaygroundProps, value: number) => JSON.stringify({ value: Math.round(value), ...p }, null, 2)
