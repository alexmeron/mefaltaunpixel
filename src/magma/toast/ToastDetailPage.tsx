import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { SegmentedControl, ToggleControl } from '../inspector'
import { Button, MagmaToastProvider, Slider, useMagmaToast } from '../ui'
import type { MagmaToastVariant } from '../ui'
import { IconTip } from '../slider/IconTip'
import { toastText } from './copy'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './ToastDetail.module.css'

const VARIANTS: MagmaToastVariant[] = ['success', 'info', 'warning', 'error']

/** The canvas: one button that fires toasts with the variant chosen in the inspector. */
function Trigger({ variant }: { variant: MagmaToastVariant }) {
  const { language } = useLanguage()
  const t = toastText(language)
  const { show } = useMagmaToast()
  const [n, setN] = useState(0)
  const [title, description] = t.messages[variant]
  return (
    <div className={styles.box}>
      <Button variant="primary" onClick={() => { show({ variant, title, description }); setN((c) => c + 1) }}>{n ? t.showMore : t.show}</Button>
      <p className={styles.hint}>{t.hint}</p>
    </div>
  )
}

function ToastDetail() {
  const { language } = useLanguage()
  const t = toastText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [copied, setCopied] = useState(false)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const [title, description] = t.messages[props.variant]
  const code = buildSnippet(props, { title, description })
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })

  return (
    <ComponentDetailLayout
      id="toast"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <MagmaToastProvider
          motion={props.motion} tinted={props.tinted} undo={props.undo} loader={props.loader} duration={props.duration}
          undoLabel={t.undo} closeLabel={t.close} viewportLabel={t.region} undoneTitle={t.undoneTitle} undoneDescription={t.undoneDesc}
        >
          <ComponentPlayground
            label={t.canvas}
            actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
            inspector={
              <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => setProps(PLAYGROUND_DEFAULTS)}>
                <InspectorGroup title={t.sections.appearance} defaultOpen>
                  <SegmentedControl label={t.fields.motion} options={(['magma', 'standard'] as const).map((m) => ({ value: m, label: t.motionNames[m] }))} value={props.motion} onChange={(motion) => patch({ motion })} />
                  <SegmentedControl label={t.fields.variant} options={VARIANTS.map((v) => ({ value: v, label: t.variantNames[v] }))} value={props.variant} onChange={(variant) => patch({ variant })} />
                  <ToggleControl label={t.fields.tinted} checked={props.tinted} onChange={(tinted) => patch({ tinted })} />
                </InspectorGroup>
                <InspectorGroup title={t.sections.behavior} defaultOpen>
                  <ToggleControl label={t.fields.undo} checked={props.undo} onChange={(undo) => patch({ undo })} />
                  <ToggleControl label={t.fields.loader} checked={props.loader} onChange={(loader) => patch({ loader })} />
                  <Slider label={t.fields.duration} unit="ms" min={2000} max={12000} step={100} value={props.duration} onValueChange={(duration) => patch({ duration })} />
                </InspectorGroup>
              </ComponentInspector>
            }
          >
            <Trigger variant={props.variant} />
          </ComponentPlayground>
        </MagmaToastProvider>
      }
      code={<ComponentCode code={code} />}
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const ToastDetailPage = () => <ToastDetail key={useLanguage().language} />
