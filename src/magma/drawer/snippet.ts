import { DRAWER_DEFAULTS, DRAWER_SUPPORT, type MagmaDrawerVariant } from '../ui'

export interface PlaygroundProps {
  variant: MagmaDrawerVariant
  liquidEdge: boolean
  dragToDismiss: boolean
  elasticResistance: boolean
  backdropMotion: boolean
  stagger: boolean
  pushContent: boolean
  amplitude: number
  viscosity: number
  stiffness: number
  damping: number
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = { ...DRAWER_DEFAULTS }

/** What the variant actually allows: an incompatible effect is off whatever its switch says. */
export const effective = (p: PlaygroundProps): PlaygroundProps => {
  const s = DRAWER_SUPPORT[p.variant]
  return {
    ...p,
    liquidEdge: p.liquidEdge && s.liquidEdge,
    elasticResistance: p.elasticResistance && s.elasticResistance && p.dragToDismiss,
    backdropMotion: p.backdropMotion && s.backdropMotion,
    stagger: p.stagger && s.stagger,
  }
}

const PHYSICS = ['amplitude', 'viscosity', 'stiffness', 'damping'] as const
const FLAGS = ['liquidEdge', 'dragToDismiss', 'elasticResistance', 'backdropMotion', 'stagger', 'pushContent'] as const

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(raw: PlaygroundProps, text: { open: string; title: string; description: string; cancel: string; save: string }) {
  const p = effective(raw)
  const s = DRAWER_SUPPORT[p.variant]
  const flag = (k: (typeof FLAGS)[number]) => {
    const supported = k === 'dragToDismiss' || k === 'pushContent' || s[k]
    return supported && p[k] !== DRAWER_DEFAULTS[k] ? [`  ${k}={${p[k]}}`] : []
  }
  const physics = p.liquidEdge ? PHYSICS.filter((k) => p[k] !== DRAWER_DEFAULTS[k]).map((k) => `  ${k}={${p[k]}}`) : []
  return [
    `import { MagmaDrawer } from './components/MagmaDrawer'`,
    ``,
    `<MagmaDrawer`,
    `  trigger={<Button>${text.open}</Button>}`,
    `  title="${text.title}"`,
    `  description="${text.description}"`,
    ...(p.variant !== DRAWER_DEFAULTS.variant ? [`  variant="${p.variant}"`] : []),
    ...FLAGS.flatMap(flag),
    ...physics,
    `  footer={({ close }) => (`,
    `    <>`,
    `      <Button variant="secondary" onClick={close}>${text.cancel}</Button>`,
    `      <Button onClick={close}>${text.save}</Button>`,
    `    </>`,
    `  )}`,
    `>`,
    `  {/* Your settings */}`,
    `</MagmaDrawer>`,
  ].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(effective(p), null, 2)
