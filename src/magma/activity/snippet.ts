import { ACTIVITY_COPY, ACTIVITY_DEFAULTS as D, type MagmaActivityAppearance, type MagmaActivityVariant } from '../ui'

/** Everything the playground changes about the component. */
export interface PlaygroundProps {
  variant: MagmaActivityVariant
  appearance: MagmaActivityAppearance
  expanded: boolean
  speed: number
  transition: number
  label: string
  description: string
  disabled: boolean
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = {
  variant: D.variant, appearance: D.appearance, expanded: D.expanded, speed: D.speed, transition: D.transition,
  label: ACTIVITY_COPY[D.variant].label, description: ACTIVITY_COPY[D.variant].description, disabled: D.disabled,
}

/** React code for the current playground. Only what differs from the defaults is written. */
export function buildSnippet(p: PlaygroundProps) {
  const own = ACTIVITY_COPY[p.variant]
  const lines = [
    ...(p.variant !== D.variant ? [`  variant="${p.variant}"`] : []),
    ...(p.appearance !== D.appearance ? [`  appearance="${p.appearance}"`] : []),
    ...(p.expanded ? [`  defaultExpanded`] : []),
    ...(p.speed !== D.speed ? [`  speed={${p.speed}}`] : []),
    ...(p.transition !== D.transition ? [`  transition={${p.transition}}`] : []),
    ...(p.label !== own.label ? [`  label=${JSON.stringify(p.label)}`] : []),
    ...(p.description !== own.description ? [`  description=${JSON.stringify(p.description)}`] : []),
    ...(p.disabled ? [`  disabled`] : []),
  ]
  return [`import { MagmaActivity } from './components/MagmaActivity'`, ``, lines.length ? `<MagmaActivity\n${lines.join('\n')}\n/>` : `<MagmaActivity />`].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(p, null, 2)
