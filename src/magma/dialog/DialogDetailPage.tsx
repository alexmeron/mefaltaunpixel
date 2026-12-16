import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { SegmentedControl, ToggleControl } from '../inspector'
import { DIALOG_SUPPORT } from '../ui'
import type { MagmaDialogVariant } from '../ui'
import { IconTip } from '../slider/IconTip'
import { dialogText } from './copy'
import { ProjectDialog } from './ProjectDialog'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, effective, type PlaygroundProps } from './snippet'
import styles from './DialogDetail.module.css'

const VARIANTS: MagmaDialogVariant[] = ['magma', 'soft', 'flat']

function DialogDetail() {
  const { language } = useLanguage()
  const t = dialogText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const can = DIALOG_SUPPORT[props.variant]
  const on = effective(props)
  const code = buildSnippet(props, t)
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })

  return (
    <ComponentDetailLayout
      id="dialog"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => { setProps(PLAYGROUND_DEFAULTS); setResult('') }}>
              <InspectorGroup title={t.sections.appearance} defaultOpen>
                <SegmentedControl label={t.fields.variant} options={VARIANTS.map((v) => ({ value: v, label: t.variantNames[v] }))} value={props.variant} onChange={(variant) => patch({ variant })} />
              </InspectorGroup>
              <InspectorGroup title={t.sections.effects} defaultOpen>
                <ToggleControl label={t.fields.stagger} checked={on.stagger} disabled={!can.stagger} onChange={(stagger) => patch({ stagger })} />
                <ToggleControl label={t.fields.elastic} checked={on.elastic} disabled={!can.elastic} onChange={(elastic) => patch({ elastic })} />
                <ToggleControl label={t.fields.backdrop} checked={on.backdropMotion} disabled={!can.backdropMotion} onChange={(backdropMotion) => patch({ backdropMotion })} />
                <ToggleControl label={t.fields.morph} checked={on.morph} disabled={!can.morph} onChange={(morph) => patch({ morph })} />
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={styles.box}>
            <ProjectDialog variant={props.variant} stagger={props.stagger} elastic={props.elastic} backdropMotion={props.backdropMotion} morph={props.morph} onSaved={setResult} />
            <p className={styles.result} aria-live="polite">{result || t.hint}</p>
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={code} />}
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const DialogDetailPage = () => <DialogDetail key={useLanguage().language} />
