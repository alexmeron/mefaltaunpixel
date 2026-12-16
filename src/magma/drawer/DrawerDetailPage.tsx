import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { SegmentedControl, ToggleControl } from '../inspector'
import { DRAWER_SUPPORT, Slider } from '../ui'
import type { MagmaDrawerVariant } from '../ui'
import { IconTip } from '../slider/IconTip'
import { drawerText } from './copy'
import { AppearanceDrawer } from './AppearanceDrawer'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, effective, type PlaygroundProps } from './snippet'
import styles from './DrawerDetail.module.css'

const VARIANTS: MagmaDrawerVariant[] = ['magma', 'soft', 'flat']

function DrawerDetail() {
  const { language } = useLanguage()
  const t = drawerText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const can = DRAWER_SUPPORT[props.variant]
  const on = effective(props)
  const code = buildSnippet(props, t)
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const physics = (key: 'amplitude' | 'viscosity' | 'stiffness' | 'damping', min: number, max: number, step: number, unit?: string) => (
    <Slider label={t.fields[key]} min={min} max={max} step={step} unit={unit} value={props[key]} disabled={!on.liquidEdge} onValueChange={(v) => patch({ [key]: v })} />
  )

  return (
    <ComponentDetailLayout
      id="drawer"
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
                <ToggleControl label={t.fields.liquid} checked={on.liquidEdge} disabled={!can.liquidEdge} onChange={(liquidEdge) => patch({ liquidEdge })} />
                <ToggleControl label={t.fields.drag} checked={on.dragToDismiss} onChange={(dragToDismiss) => patch({ dragToDismiss })} />
                <ToggleControl label={t.fields.resist} checked={on.elasticResistance} disabled={!can.elasticResistance || !props.dragToDismiss} onChange={(elasticResistance) => patch({ elasticResistance })} />
                <ToggleControl label={t.fields.backdrop} checked={on.backdropMotion} disabled={!can.backdropMotion} onChange={(backdropMotion) => patch({ backdropMotion })} />
                <ToggleControl label={t.fields.stagger} checked={on.stagger} disabled={!can.stagger} onChange={(stagger) => patch({ stagger })} />
                <ToggleControl label={t.fields.push} checked={on.pushContent} onChange={(pushContent) => patch({ pushContent })} />
              </InspectorGroup>
              <InspectorGroup title={t.sections.physics} defaultOpen>
                {physics('amplitude', 0, 48, 1, 'px')}
                {physics('viscosity', 0, 1, 0.05)}
                {physics('stiffness', 60, 300, 10)}
                {physics('damping', 4, 35, 1)}
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={styles.box}>
            <AppearanceDrawer {...on} onSaved={setResult} />
            <p className={styles.result} aria-live="polite">{result || t.hint}</p>
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={code} />}
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const DrawerDetailPage = () => <DrawerDetail key={useLanguage().language} />
