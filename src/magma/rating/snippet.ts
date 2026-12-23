import { RATING_DEFAULTS, type MotionMode, type MagmaRatingColor, type MagmaRatingSize, type MagmaRatingVariant } from '../ui'

/** Everything the playground changes about the component. */
export interface PlaygroundProps {
  motion: MotionMode
  variant: MagmaRatingVariant
  size: MagmaRatingSize
  value: number
  step: 0.5 | 1
  color: MagmaRatingColor
  showValue: boolean
  readOnly: boolean
  disabled: boolean
  stiffness: number
  damping: number
  elasticity: number
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = {
  motion: 'magma', variant: RATING_DEFAULTS.variant, size: RATING_DEFAULTS.size, value: RATING_DEFAULTS.value, step: RATING_DEFAULTS.step, color: RATING_DEFAULTS.color,
  showValue: RATING_DEFAULTS.showValue, readOnly: RATING_DEFAULTS.readOnly, disabled: RATING_DEFAULTS.disabled,
  stiffness: RATING_DEFAULTS.stiffness, damping: RATING_DEFAULTS.damping, elasticity: RATING_DEFAULTS.elasticity,
}

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps, text: { name: string }) {
  const d = PLAYGROUND_DEFAULTS
  const str = (k: 'variant' | 'size' | 'color') => (p[k] !== d[k] ? [`  ${k}="${p[k]}"`] : [])
  const num = (k: 'value' | 'step' | 'stiffness' | 'damping' | 'elasticity') => (p[k] !== d[k] ? [`  ${k === 'value' ? 'defaultValue' : k}={${p[k]}}`] : [])
  const flag = (k: 'showValue' | 'readOnly' | 'disabled') => (p[k] ? [`  ${k}`] : [])
  return [
    `import { MagmaRating } from './components/MagmaRating'`,
    ``,
    `<MagmaRating`,
    `  label="${text.name}"`,
    ...(p.motion === 'standard' ? [`  motion="standard"`] : []),
    ...str('variant'), ...str('size'), ...str('color'), ...num('value'), ...num('step'), ...flag('showValue'), ...flag('readOnly'), ...flag('disabled'),
    // The physics mean nothing in standard motion.
    ...(p.motion === 'standard' ? [] : [...num('stiffness'), ...num('damping'), ...num('elasticity')]),
    `/>`,
  ].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(p, null, 2)
