import { INPUT_DEFAULTS, type MagmaInputLabelMode, type MagmaInputSize, type MagmaInputState } from '../ui'

/** Everything the playground changes about the component. */
export interface PlaygroundProps {
  size: MagmaInputSize
  state: MagmaInputState
  label: boolean
  labelMode: MagmaInputLabelMode
  description: boolean
  leading: boolean
  trailing: boolean
  clearable: boolean
  counter: boolean
  disabled: boolean
  readOnly: boolean
  accent: boolean
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = {
  size: INPUT_DEFAULTS.size, state: INPUT_DEFAULTS.state, label: INPUT_DEFAULTS.label, labelMode: INPUT_DEFAULTS.labelMode, description: INPUT_DEFAULTS.description,
  leading: INPUT_DEFAULTS.leading, trailing: INPUT_DEFAULTS.trailing, clearable: INPUT_DEFAULTS.clearable, counter: INPUT_DEFAULTS.counter,
  disabled: INPUT_DEFAULTS.disabled, readOnly: INPUT_DEFAULTS.readOnly, accent: INPUT_DEFAULTS.accent,
}

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps, text: { label: string; placeholder: string; hint: string; invalid: string; verified: string }) {
  const message = p.state === 'error' ? text.invalid : p.state === 'success' ? text.verified : p.description ? text.hint : ''
  const lines = [
    `import { Mail, Info } from 'lucide-react'`,
    `import { MagmaInput } from './components/MagmaInput'`,
    ``,
    `<MagmaInput`,
    ...(p.size !== INPUT_DEFAULTS.size ? [`  size="${p.size}"`] : []),
    ...(p.state !== INPUT_DEFAULTS.state ? [`  state="${p.state}"`] : []),
    ...(p.label ? [`  label="${text.label}"`] : [`  aria-label="${text.label}"`]),
    ...(p.label && p.labelMode !== INPUT_DEFAULTS.labelMode ? [`  labelMode="${p.labelMode}"`] : []),
    ...(message ? [`  description="${message}"`] : []),
    // A floating label takes the placeholder's place.
    ...(p.label && p.labelMode === 'floating' ? [] : [`  placeholder="${text.placeholder}"`]),
    ...(p.leading ? [`  leading={<Mail />}`] : []),
    ...(p.trailing ? [`  trailing={<Info />}`] : []),
    ...(!p.clearable ? [`  clearable={false}`] : []),
    ...(p.counter ? [`  counter`] : []),
    ...(p.disabled ? [`  disabled`] : []),
    ...(p.readOnly ? [`  readOnly`] : []),
    ...(p.accent ? [`  accent`] : []),
    `/>`,
  ]
  return lines.join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(p, null, 2)
