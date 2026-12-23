import { TOAST_DEFAULTS, type MagmaToastVariant, type MotionMode } from '../ui'

export interface PlaygroundProps {
  motion: MotionMode
  variant: MagmaToastVariant
  tinted: boolean
  undo: boolean
  loader: boolean
  duration: number
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = {
  motion: 'magma', variant: TOAST_DEFAULTS.variant, tinted: TOAST_DEFAULTS.tinted, undo: TOAST_DEFAULTS.undo, loader: TOAST_DEFAULTS.loader, duration: TOAST_DEFAULTS.duration,
}

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps, text: { title: string; description: string }) {
  const provider = [
    ...(p.motion === 'standard' ? [`motion="standard"`] : []),
    ...(p.tinted !== TOAST_DEFAULTS.tinted ? [`tinted={${p.tinted}}`] : []),
    ...(p.undo !== TOAST_DEFAULTS.undo ? [`undo={${p.undo}}`] : []),
    ...(p.loader !== TOAST_DEFAULTS.loader ? [`loader={${p.loader}}`] : []),
    ...(p.duration !== TOAST_DEFAULTS.duration ? [`duration={${p.duration}}`] : []),
  ]
  return [
    `import { MagmaToastProvider, useMagmaToast } from './components/MagmaToast'`,
    ``,
    `// Once, near the root of the app`,
    provider.length ? `<MagmaToastProvider ${provider.join(' ')}>` : `<MagmaToastProvider>`,
    `  <App />`,
    `</MagmaToastProvider>`,
    ``,
    `// Anywhere below it`,
    `const { show } = useMagmaToast()`,
    ``,
    `show({`,
    ...(p.variant !== TOAST_DEFAULTS.variant ? [`  variant: '${p.variant}',`] : []),
    `  title: '${text.title}',`,
    `  description: '${text.description}',`,
    `})`,
  ].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(p, null, 2)
