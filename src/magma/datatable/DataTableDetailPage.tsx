import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { ToggleControl } from '../inspector'
import { Slider } from '../ui'
import { IconTip } from '../slider/IconTip'
import { tableText } from './copy'
import { ProjectsTable } from './ProjectsTable'
import { EFFECTS, PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './DataTableDetail.module.css'

const FIELD = { liquidSelection: 'liquid', bulkMotion: 'bulk', dragReorder: 'reorder' } as const

export function DataTableDetailPage() {
  const { language } = useLanguage()
  const t = tableText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  // Only Reset changes this key: the table keeps its selection and order while the controls move.
  const [run, setRun] = useState(0)
  const [copied, setCopied] = useState(false)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })

  return (
    <ComponentDetailLayout
      id="table"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => { setProps(PLAYGROUND_DEFAULTS); setRun((n) => n + 1) }}>
              <InspectorGroup title={t.sections.behaviours} defaultOpen>
                {EFFECTS.map((k) => <ToggleControl key={k} label={t.fields[FIELD[k]]} checked={props[k]} onChange={(v) => patch({ [k]: v })} />)}
              </InspectorGroup>
              <InspectorGroup title={t.sections.surface} defaultOpen>
                <Slider label={t.fields.tension} min={0} max={100} step={1} unit="%" value={props.tension} disabled={!props.liquidSelection} onValueChange={(tension) => patch({ tension })} />
                <Slider label={t.fields.viscosity} min={0} max={100} step={1} unit="%" value={props.viscosity} disabled={!props.liquidSelection} onValueChange={(viscosity) => patch({ viscosity })} />
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={styles.box}><ProjectsTable key={run} {...props} /></div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={buildSnippet(props, t)} />}
    />
  )
}
