import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { ComponentSection } from '../detail/ComponentSection'
import { SegmentedControl, ToggleControl } from '../inspector'
import { LIQUID_FLAGS, LIQUID_RELEVANT, LiquidButton, Slider, scope } from '../ui'
import type { LiquidButtonSize, LiquidButtonVariant, LiquidOutcome, LiquidPhysicsKey } from '../ui'
import { IconTip } from '../slider/IconTip'
import { buttonText } from './copy'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './ButtonDetail.module.css'

const VARIANTS: LiquidButtonVariant[] = ['flood', 'hold', 'feedback']
const SIZES: LiquidButtonSize[] = ['sm', 'md', 'lg', 'xl']
const OUTCOMES: LiquidOutcome[] = ['success', 'error']

/** The sliders of the reference: [min, max, step, unit]. */
const RANGES: Record<LiquidPhysicsKey, [number, number, number, string]> = {
  duration: [1, 10, 0.5, ' s'], amplitude: [0, 18, 1, ' px'], viscosity: [0, 100, 1, '%'], tension: [0, 100, 1, '%'], spread: [10, 60, 1, '%'],
  transition: [200, 1500, 50, ' ms'], holdDuration: [800, 3000, 100, ' ms'], holdAmplitude: [0, 24, 1, ' px'], retract: [150, 800, 50, ' ms'],
}

function ButtonDetail() {
  const { language } = useLanguage()
  const t = buttonText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [run, setRun] = useState(0)
  const [copied, setCopied] = useState(false)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const labels = t.labels[props.variant]
  const flags = LIQUID_FLAGS[props.variant]
  const code = buildSnippet(props, labels.idle)
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const toggle = (key: 'semantic' | 'autoReset' | 'percentage' | 'accent' | 'slow') =>
    flags.includes(key) && <ToggleControl label={t.fields[key]} checked={props[key]} onChange={(v) => patch({ [key]: v })} />
  const name = (key: LiquidPhysicsKey) => (key === 'transition' && props.variant === 'feedback' ? t.transitionFeedback : t.fields[key])

  return (
    <ComponentDetailLayout
      id="button"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => { setProps(PLAYGROUND_DEFAULTS); setRun((n) => n + 1) }}>
              <InspectorGroup title={t.sections.appearance} defaultOpen>
                <SegmentedControl label={t.fields.variant} options={VARIANTS.map((v) => ({ value: v, label: t.variants[v] }))} value={props.variant} onChange={(variant) => patch({ variant })} />
                <SegmentedControl label={t.fields.size} options={SIZES.map((s) => ({ value: s, label: s.toUpperCase() }))} value={props.size} onChange={(size) => patch({ size })} />
                <ToggleControl label={t.fields.disabled} checked={props.disabled} onChange={(disabled) => patch({ disabled })} />
              </InspectorGroup>
              <InspectorGroup title={t.sections.behavior} defaultOpen>
                {flags.includes('outcome') && <SegmentedControl label={t.fields.outcome} options={OUTCOMES.map((v) => ({ value: v, label: t.outcomes[v] }))} value={props.outcome} onChange={(outcome) => patch({ outcome })} />}
                {toggle('semantic')}
                {toggle('autoReset')}
                {toggle('percentage')}
                {toggle('accent')}
                {toggle('slow')}
              </InspectorGroup>
              <InspectorGroup title={t.sections.physics} defaultOpen>
                {LIQUID_RELEVANT[props.variant].map((key) => {
                  const [min, max, step, unit] = RANGES[key]
                  return <Slider key={key} label={name(key)} min={min} max={max} step={step} unit={unit} value={props[key]} onValueChange={(v) => patch({ [key]: v })} />
                })}
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={`${scope.scope} ${styles.box}`}>
            <LiquidButton
              key={run}
              {...props}
              labels={labels}
              aria-describedby={undefined}
            />
            <p className={styles.hint}>{t.hint}</p>
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={code} />}
      variants={
        <ComponentSection title={t.variantsSection.title} description={t.variantsSection.desc}>
          <div className={`${scope.scope} ${styles.row}`}>
            {VARIANTS.map((v) => <LiquidButton key={v} variant={v} size="xl" labels={t.labels[v]} />)}
          </div>
        </ComponentSection>
      }
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const ButtonDetailPage = () => <ButtonDetail key={useLanguage().language} />
