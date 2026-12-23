import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import {
  ComponentCode, ComponentDetailLayout, ComponentExamples, ComponentInspector, ComponentPlayground, ComponentVariants,
  InspectorGroup,
} from '../detail'
import { SegmentedControl, SelectControl, ToggleControl } from '../inspector'
import { CHECKBOX_PRESETS, Checkbox, Slider, matchCheckboxPreset } from '../ui'
import type { CheckboxPhysics, CheckboxPreset, CheckboxShape, CheckboxSize, CheckboxValue } from '../ui'
import { IconTip } from '../slider/IconTip'
import { Checklist } from './Checklist'
import { checkboxText } from './copy'
import { PHYSICS_DEFAULTS, PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './Checkbox.module.css'

const SIZES: CheckboxSize[] = ['sm', 'md', 'lg', 'xl']
const SHAPES: CheckboxShape[] = ['square', 'rounded', 'circle']

/** A state shown on its own; the indeterminate one goes back to indeterminate when unchecked, as in the reference. */
function StateBox({ initial, label }: { initial: CheckboxValue; label: string }) {
  const [v, setV] = useState<CheckboxValue>(initial)
  return <Checkbox aria-label={label} checked={v} onCheckedChange={(next) => setV(initial === 'mixed' && !next ? 'mixed' : next)} />
}

function CheckboxDetail() {
  const { language } = useLanguage()
  const t = checkboxText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [physics, setPhysics] = useState<CheckboxPhysics>(PHYSICS_DEFAULTS)
  const [resetKey, setResetKey] = useState(0)
  const [copied, setCopied] = useState(false)

  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const setPhys = <K extends keyof CheckboxPhysics>(key: K) => (value: CheckboxPhysics[K]) => setPhysics((p) => ({ ...p, [key]: value }))
  const matched = matchCheckboxPreset(physics)
  const standard = props.motion === 'standard'
  const reset = () => { setProps(PLAYGROUND_DEFAULTS); setPhysics(PHYSICS_DEFAULTS); setResetKey((k) => k + 1) }
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })

  return (
    <ComponentDetailLayout
      id="checkbox"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props, physics))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={reset}>
              <InspectorGroup title={t.sections.appearance} defaultOpen>
                <SegmentedControl label={t.fields.size} options={SIZES.map((s) => ({ value: s, label: s === 'sm' ? 'S' : s === 'md' ? 'M' : s === 'lg' ? 'L' : 'XL' }))} value={props.size} onChange={(size) => patch({ size })} />
                <SelectControl label={t.fields.shape} options={SHAPES.map((s) => ({ value: s, label: t.shapes[s] }))} value={props.shape} onChange={(shape) => patch({ shape })} />
                <ToggleControl label={t.fields.disabled} checked={props.disabled} onChange={(disabled) => patch({ disabled })} />
                <ToggleControl label={t.accent} checked={props.accent} onChange={(accent) => patch({ accent })} />
                <SegmentedControl label={t.fields.motion} options={(['magma', 'standard'] as const).map((m) => ({ value: m, label: t.motionNames[m] }))} value={props.motion} onChange={(motion) => patch({ motion })} />
              </InspectorGroup>

              {!standard && <>
              <InspectorGroup title={t.sections.liquid} defaultOpen>
                <SelectControl
                  customLabel={t.custom} label={t.preset}
                  options={(Object.keys(CHECKBOX_PRESETS) as CheckboxPreset[]).map((id) => ({ value: id, label: t.presetNames[id] }))}
                  value={(matched ?? 'none') as CheckboxPreset} onChange={(id) => setPhysics({ ...CHECKBOX_PRESETS[id] })}
                />
                <ToggleControl label={t.liquidProps.liquid} checked={physics.liquid} onChange={setPhys('liquid')} />
                <ToggleControl label={t.liquidProps.animated} checked={physics.animated} onChange={setPhys('animated')} />
                <ToggleControl label={t.liquidProps.press} checked={physics.press} onChange={setPhys('press')} />
              </InspectorGroup>

              <InspectorGroup title={t.sections.advanced}>
                <Slider label={t.liquidProps.duration} unit="ms" min={100} max={800} step={10} value={physics.duration} onValueChange={setPhys('duration')} />
                <Slider label={t.liquidProps.viscosity} unit="%" min={0} max={100} step={1} value={physics.viscosity} onValueChange={setPhys('viscosity')} />
                <Slider label={t.liquidProps.elasticity} unit="%" min={0} max={100} step={1} value={physics.elasticity} onValueChange={setPhys('elasticity')} />
                <Slider label={t.liquidProps.amplitude} unit="%" min={0} max={100} step={1} value={physics.amplitude} onValueChange={setPhys('amplitude')} />
                <Slider label={t.liquidProps.pressure} unit="%" min={0} max={100} step={1} value={physics.pressure} onValueChange={setPhys('pressure')} />
              </InspectorGroup>
              </>}
            </ComponentInspector>
          }
        >
          <div className={styles.box} key={resetKey}>
            {t.items.map((label, i) => <Checkbox key={label} label={label} defaultChecked={i === 0} motion={props.motion} {...(standard ? {} : physics)} size={props.size} shape={props.shape} disabled={props.disabled} accent={props.accent} />)}
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={buildSnippet(props, physics, matched)} />}
      variants={
        <ComponentVariants
          title={t.statesTitle}
          items={([['unchecked', false], ['checked', true], ['mixed', 'mixed']] as const).map(([k, initial]) => ({
            name: t.states[k], node: <div className={styles.state}><StateBox initial={initial} label={t.states[k]} /></div>,
          }))}
        />
      }
      examples={<ComponentExamples><Checklist /></ComponentExamples>}
    />
  )
}

export const CheckboxDetailPage = () => <CheckboxDetail key={useLanguage().language} />
