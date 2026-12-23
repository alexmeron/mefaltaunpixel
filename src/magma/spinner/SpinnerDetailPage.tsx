import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentExamples, ComponentInspector, ComponentPlayground, ComponentVariants, InspectorGroup } from '../detail'
import { SegmentedControl, ToggleControl } from '../inspector'
import { MagmaSpinner, SPINNER_SIZES, SPINNER_SPEED, Slider, scope } from '../ui'
import type { SpinnerSize, SpinnerVariant } from '../ui'
import { IconTip } from '../slider/IconTip'
import { spinnerText } from './copy'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import { SpinnerExamples } from './SpinnerExamples'
import styles from './SpinnerDetail.module.css'

const VARIANTS: SpinnerVariant[] = ['infinity', 'circular']
const SIZES = Object.keys(SPINNER_SIZES) as SpinnerSize[]

export function SpinnerDetailPage() {
  const { language } = useLanguage()
  const t = spinnerText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [copied, setCopied] = useState(false)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })

  return (
    <ComponentDetailLayout
      id="spinner"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => setProps(PLAYGROUND_DEFAULTS)}>
              <InspectorGroup title={t.sections.appearance} defaultOpen>
                <SegmentedControl label={t.fields.variant} options={VARIANTS.map((v) => ({ value: v, label: t.variants[v] }))} value={props.variant} onChange={(variant) => patch({ variant })} />
                <SegmentedControl label={t.fields.size} options={SIZES.map((s) => ({ value: s, label: `${s === 'sm' ? 'S' : s === 'md' ? 'M' : s === 'lg' ? 'L' : 'XL'}` }))} value={props.size} onChange={(size) => patch({ size })} />
              </InspectorGroup>
              <InspectorGroup title={t.sections.motion} defaultOpen>
                <SegmentedControl label={t.fields.motion} options={(['magma', 'standard'] as const).map((m) => ({ value: m, label: t.motionNames[m] }))} value={props.motion} onChange={(motion) => patch({ motion })} />
                <Slider label={t.fields.speed} unit="×" min={SPINNER_SPEED.min} max={SPINNER_SPEED.max} step={SPINNER_SPEED.step} value={props.speed} onValueChange={(speed) => patch({ speed: Math.round(speed * 10) / 10 })} />
                <ToggleControl label={t.fields.paused} checked={props.paused} onChange={(paused) => patch({ paused })} />
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={styles.box}><MagmaSpinner {...props} label={t.loading} /></div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={buildSnippet(props, t.loading)} />}
      variants={
        <ComponentVariants
          title={t.statesTitle}
          items={[
            {
              name: t.states.variants,
              node: (
                <div className={`${scope.scope} ${styles.state}`}>
                  {VARIANTS.map((v) => <div key={v} className={styles.sample}><MagmaSpinner variant={v} size="xl" label={t.variants[v]} /><span>{t.variants[v]}</span></div>)}
                </div>
              ),
            },
            {
              name: t.states.sizes,
              node: (
                <div className={`${scope.scope} ${styles.state}`}>
                  {SIZES.map((s) => (
                    <div key={s} className={styles.sample}>
                      <div style={{ display: 'flex', gap: 10 }}><MagmaSpinner size={s} /><MagmaSpinner size={s} variant="circular" /></div><span>{SPINNER_SIZES[s]}px</span>
                    </div>
                  ))}
                </div>
              ),
            },
            { name: t.states.paused, node: <div className={`${scope.scope} ${styles.state}`}><MagmaSpinner size="xl" paused label={t.loading} /></div> },
          ]}
        />
      }
      examples={<ComponentExamples><SpinnerExamples /></ComponentExamples>}
    />
  )
}
