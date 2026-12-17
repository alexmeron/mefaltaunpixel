import { FILE_UPLOAD_PHYSICS as P } from '../ui'

export interface PlaygroundProps { amplitude: number; viscosity: number; speed: number }
export const PLAYGROUND_DEFAULTS: PlaygroundProps = { amplitude: P.amplitude, viscosity: Math.round(P.viscosity * 100), speed: 1 }

/** React code for the current playground. Only what differs from the defaults is written. */
export function buildSnippet(p: PlaygroundProps) {
  const lines = [
    ...(p.amplitude !== PLAYGROUND_DEFAULTS.amplitude || p.viscosity !== PLAYGROUND_DEFAULTS.viscosity
      ? [`  physics={{ ${[p.amplitude !== PLAYGROUND_DEFAULTS.amplitude ? `amplitude: ${p.amplitude}` : '', p.viscosity !== PLAYGROUND_DEFAULTS.viscosity ? `viscosity: ${p.viscosity / 100}` : ''].filter(Boolean).join(', ')} }}`]
      : []),
    ...(p.speed !== 1 ? [`  speed={${p.speed}}`] : []),
    `  labels={labels}`,
  ]
  return [`import { FileUpload } from './components/FileUpload'`, ``, `<FileUpload`, ...lines, `/>`].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify({ physics: { amplitude: p.amplitude, viscosity: p.viscosity / 100 }, speed: p.speed }, null, 2)
