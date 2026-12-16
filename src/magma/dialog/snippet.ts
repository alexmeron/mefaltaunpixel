import { DIALOG_DEFAULTS, DIALOG_SUPPORT, type MagmaDialogVariant } from '../ui'

export interface PlaygroundProps {
  variant: MagmaDialogVariant
  stagger: boolean
  elastic: boolean
  backdropMotion: boolean
  morph: boolean
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = { ...DIALOG_DEFAULTS }

/** What the variant actually allows: an incompatible effect is off whatever its switch says. */
export const effective = (p: PlaygroundProps): PlaygroundProps => {
  const s = DIALOG_SUPPORT[p.variant]
  return { ...p, stagger: p.stagger && s.stagger, elastic: p.elastic && s.elastic, backdropMotion: p.backdropMotion && s.backdropMotion, morph: p.morph && s.morph }
}

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(raw: PlaygroundProps, text: { open: string; title: string; description: string; cancel: string; save: string }) {
  const p = effective(raw)
  const s = DIALOG_SUPPORT[p.variant]
  const lines = [
    `import { MagmaDialog } from './components/MagmaDialog'`,
    ``,
    `<MagmaDialog`,
    `  trigger={<Button>${text.open}</Button>}`,
    `  title="${text.title}"`,
    `  description="${text.description}"`,
    ...(p.variant !== DIALOG_DEFAULTS.variant ? [`  variant="${p.variant}"`] : []),
    ...(s.stagger && p.stagger !== DIALOG_DEFAULTS.stagger ? [`  stagger={${p.stagger}}`] : []),
    ...(s.elastic && p.elastic !== DIALOG_DEFAULTS.elastic ? [`  elastic={${p.elastic}}`] : []),
    ...(s.backdropMotion && p.backdropMotion !== DIALOG_DEFAULTS.backdropMotion ? [`  backdropMotion={${p.backdropMotion}}`] : []),
    ...(s.morph && p.morph !== DIALOG_DEFAULTS.morph ? [`  morph`] : []),
    `  footer={({ close }) => (`,
    `    <>`,
    `      <Button variant="secondary" onClick={close}>${text.cancel}</Button>`,
    `      <Button onClick={close}>${text.save}</Button>`,
    `    </>`,
    `  )}`,
    `>`,
    `  <MagmaInput label="Project name" defaultValue="Magma Design System" />`,
    `</MagmaDialog>`,
  ]
  return lines.join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(effective(p), null, 2)
