import { useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { MagmaCommandPalette, Slider, scope } from '../ui'
import { SegmentedControl } from '../inspector'
import type { MagmaCommand } from '../ui'
import { IconTip } from '../slider/IconTip'
import { commandPaletteText, paletteCommands, toggleSiteTheme } from './copy'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './CommandPaletteDetail.module.css'

function CommandPaletteDetail() {
  const { language } = useLanguage()
  const t = commandPaletteText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [status, setStatus] = useState<string>(t.status)
  const [copied, setCopied] = useState(false)
  const commands = useMemo(() => paletteCommands(language), [language])
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const code = buildSnippet(props)
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const execute = (c: MagmaCommand) => {
    if (c.icon === 'theme') toggleSiteTheme()
    setStatus(`${c.label} · ${c.icon === 'theme' ? t.applied : t.demo}`)
  }
  const slider = (key: 'duration' | 'stretch' | 'viscosity' | 'elasticity', label: string, min: number, max: number, step: number, unit: string) => (
    <Slider label={label} unit={unit} min={min} max={max} step={step} value={props[key]} onValueChange={(v) => patch({ [key]: v })} />
  )

  return (
    <ComponentDetailLayout
      id="command-palette"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => { setProps(PLAYGROUND_DEFAULTS); setStatus(t.status) }}>
              <InspectorGroup title={t.sections.motion} defaultOpen>
                <SegmentedControl label={t.fields.motion} options={(['magma', 'standard'] as const).map((m) => ({ value: m, label: t.motionNames[m] }))} value={props.motion} onChange={(motion) => patch({ motion })} />
              </InspectorGroup>
              {props.motion === 'magma' && (
                <InspectorGroup title={t.sections.liquid} defaultOpen>
                  {slider('duration', t.fields.duration, 80, 650, 10, 'ms')}
                  {slider('stretch', t.fields.stretch, 0, 60, 1, '%')}
                  {slider('viscosity', t.fields.viscosity, 0, 60, 1, '%')}
                  {slider('elasticity', t.fields.elasticity, 0, 40, 1, '%')}
                </InspectorGroup>
              )}
            </ComponentInspector>
          }
        >
          <div className={`${scope.scope} ${styles.box}`}>
            <MagmaCommandPalette commands={commands} labels={t.labels} shortcut onExecute={execute} {...props} />
            <p className={styles.status} role="status">{status}</p>
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={code} />}
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const CommandPaletteDetailPage = () => <CommandPaletteDetail key={useLanguage().language} />
