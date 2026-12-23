import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { SegmentedControl } from '../inspector'
import { MagmaStepper, Slider, scope } from '../ui'
import type { MagmaStepperSize } from '../ui'
import { IconTip } from '../slider/IconTip'
import { stepperText } from './copy'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import { ToggleControl } from '../inspector'
import styles from './StepperDetail.module.css'

const SIZES: MagmaStepperSize[] = ['sm', 'md', 'lg', 'xl']

function StepperDetail() {
  const { language } = useLanguage()
  const t = stepperText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [run, setRun] = useState(0)
  const [copied, setCopied] = useState(false)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const standard = props.motion === 'standard'
  // Standard motion has no inertia: it is not passed, so the component decides.
  const { inertia, ...rest } = props
  const stepperProps = standard ? rest : { ...rest, inertia }
  const code = buildSnippet(props, t)
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const slider = (key: 'holdDelay' | 'repeatInterval' | 'sensitivity' | 'inertia' | 'limitFeedback', label: string, min: number, max: number, step: number, unit: string, disabled = false) => (
    <Slider label={label} min={min} max={max} step={step} unit={unit} value={props[key]} disabled={disabled} onValueChange={(v) => patch({ [key]: v })} />
  )

  return (
    <ComponentDetailLayout
      id="stepper"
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
                <SegmentedControl label={t.fields.motion} options={(['magma', 'standard'] as const).map((m) => ({ value: m, label: t.motionNames[m] }))} value={props.motion} onChange={(motion) => patch({ motion })} />
                <SegmentedControl label={t.fields.size} options={SIZES.map((s) => ({ value: s, label: s.toUpperCase() }))} value={props.size} onChange={(size) => patch({ size })} />
              </InspectorGroup>
              <InspectorGroup title={t.sections.hold} defaultOpen>
                {slider('holdDelay', t.fields.delay, 100, 1000, 50, ' ms')}
                {slider('repeatInterval', t.fields.interval, 30, 300, 10, ' ms')}
              </InspectorGroup>
              <InspectorGroup title={t.sections.drag} defaultOpen>
                <ToggleControl label={t.fields.drag} checked={props.dragToCount} onChange={(dragToCount) => patch({ dragToCount })} />
                {slider('sensitivity', t.fields.sensitivity, 5, 24, 1, ' px', !props.dragToCount)}
                {!standard && slider('inertia', t.fields.inertia, 0, 100, 1, '%', !props.dragToCount)}
              </InspectorGroup>
              <InspectorGroup title={t.sections.limit} defaultOpen>
                {slider('limitFeedback', t.fields.feedback, 60, 300, 10, ' ms')}
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={`${scope.scope} ${styles.box}`}>
            <span className={styles.name}>{t.name}</span>
            <MagmaStepper key={run} label={t.name} decrementLabel={t.remove} incrementLabel={t.add} {...stepperProps} />
            <p className={styles.hint}>{props.dragToCount ? t.hintDrag : t.hintHold}</p>
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={code} />}
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const StepperDetailPage = () => <StepperDetail key={useLanguage().language} />
