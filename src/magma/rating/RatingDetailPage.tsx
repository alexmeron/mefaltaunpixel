import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { SegmentedControl, ToggleControl } from '../inspector'
import { MagmaRating, Slider, scope } from '../ui'
import type { MagmaRatingColor, MagmaRatingSize, MagmaRatingVariant } from '../ui'
import { IconTip } from '../slider/IconTip'
import { ratingText } from './copy'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './RatingDetail.module.css'

const VARIANTS: MagmaRatingVariant[] = ['liquid', 'flow']
const SIZES: MagmaRatingSize[] = ['sm', 'md', 'lg']
const COLORS: MagmaRatingColor[] = ['foreground', 'magma', 'gold']
const STEPS: PlaygroundProps['step'][] = [0.5, 1]

function RatingDetail() {
  const { language } = useLanguage()
  const t = ratingText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [copied, setCopied] = useState(false)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const standard = props.motion === 'standard'
  const code = buildSnippet(props, t)
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const format = (v: number) => (language === 'es' ? String(v).replace('.', ',') : String(v))
  const physics = (key: 'stiffness' | 'damping' | 'elasticity', label: string, min: number, max: number, step: number, unit = '') => (
    <Slider label={label} min={min} max={max} step={step} unit={unit} value={props[key]} onValueChange={(v) => patch({ [key]: v })} />
  )

  return (
    <ComponentDetailLayout
      id="rating"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => setProps(PLAYGROUND_DEFAULTS)}>
              <InspectorGroup title={t.sections.properties} defaultOpen>
                <SegmentedControl label={t.fields.motion} options={(['magma', 'standard'] as const).map((m) => ({ value: m, label: t.motionNames[m] }))} value={props.motion} onChange={(motion) => patch({ motion })} />
                <SegmentedControl label={t.fields.variant} options={VARIANTS.map((v) => ({ value: v, label: t.variantNames[v] }))} value={props.variant} onChange={(variant) => patch({ variant })} />
                <SegmentedControl label={t.fields.size} options={SIZES.map((s) => ({ value: s, label: s === 'sm' ? 'S' : s === 'md' ? 'M' : 'L' }))} value={props.size} onChange={(size) => patch({ size })} />
                <Slider label={t.fields.value} min={0} max={5} step={props.step} value={props.value} formatValue={format} onValueChange={(value) => patch({ value })} />
                <SegmentedControl label={t.fields.precision} options={STEPS.map((s) => ({ value: String(s), label: format(s) }))} value={String(props.step)} onChange={(s) => patch({ step: Number(s) as PlaygroundProps['step'] })} />
                <SegmentedControl label={t.fields.color} options={COLORS.map((c) => ({ value: c, label: t.colorNames[c] }))} value={props.color} onChange={(color) => patch({ color })} />
                <ToggleControl label={t.fields.showValue} checked={props.showValue} onChange={(showValue) => patch({ showValue })} />
                <ToggleControl label={t.fields.readOnly} checked={props.readOnly} onChange={(readOnly) => patch({ readOnly })} />
                <ToggleControl label={t.fields.disabled} checked={props.disabled} onChange={(disabled) => patch({ disabled })} />
              </InspectorGroup>
              {!standard && (
                <InspectorGroup title={t.sections.physics} defaultOpen>
                  {physics('stiffness', t.fields.stiffness, 90, 460, 5)}
                  {physics('damping', t.fields.damping, 7, 35, 1)}
                  {physics('elasticity', t.fields.elasticity, 0, 100, 1, '%')}
                </InspectorGroup>
              )}
            </ComponentInspector>
          }
        >
          <div className={`${scope.scope} ${styles.box}`}>
            <MagmaRating
              label={t.name} formatValue={format} variant={props.variant} size={props.size} color={props.color} step={props.step}
              showValue={props.showValue} readOnly={props.readOnly} disabled={props.disabled}
              motion={props.motion}
              {...(standard ? {} : { stiffness: props.stiffness, damping: props.damping, elasticity: props.elasticity })}
              value={props.value} onValueChange={(value) => patch({ value })}
            />
            <p className={styles.hint}>{t.hint}</p>
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={code} />}
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const RatingDetailPage = () => <RatingDetail key={useLanguage().language} />
