import { useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import {
  ComponentCode, ComponentDetailLayout, ComponentExamples, ComponentInspector, ComponentPlayground, ComponentVariants,
  InspectorGroup,
} from '../detail'
import { GummyFriends } from '../gummy/GummyFriends'
import { SegmentedControl, SelectControl, ToggleControl } from '../inspector'
import { COLOR_OPTIONS, MagmaSelect, SELECT_PRESETS, Slider, matchSelectPreset } from '../ui'
import type { MagmaSelectPhysics, MagmaSelectPreset, MagmaSelectSize, MagmaSelectVariant } from '../ui'
import { IconTip } from '../slider/IconTip'
import { TextField } from '../slider/Fields'
import { selectText } from './copy'
import { PHYSICS_DEFAULTS, PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './SelectDetail.module.css'

const VARIANTS: MagmaSelectVariant[] = ['default', 'searchable', 'multiple', 'grouped']
const SIZES: MagmaSelectSize[] = ['sm', 'md', 'lg']

function SelectDetail() {
  const { language } = useLanguage()
  const t = selectText(language)

  const initial: PlaygroundProps = { ...PLAYGROUND_DEFAULTS, label: t.colorLabel, placeholder: t.placeholder }
  const [props, setProps] = useState<PlaygroundProps>(initial)
  const [physics, setPhysics] = useState<MagmaSelectPhysics>(PHYSICS_DEFAULTS)
  const [resetKey, setResetKey] = useState(0)
  const [copied, setCopied] = useState(false)

  const options = useMemo(() => COLOR_OPTIONS.map((o) => ({ ...o, group: t.groups[o.group as keyof typeof t.groups] })), [t])
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const setPhys = <K extends keyof MagmaSelectPhysics>(key: K) => (value: MagmaSelectPhysics[K]) => setPhysics((p) => ({ ...p, [key]: value }))
  const matched = matchSelectPreset(physics)
  const choosePreset = (id: MagmaSelectPreset) => setPhysics({ ...SELECT_PRESETS[id] })
  // The shape of the physics follows the closest preset: Flat is flat, Magma keeps its own formulas.
  const reset = () => { setProps(initial); setPhysics(PHYSICS_DEFAULTS); setResetKey((k) => k + 1) }

  const code = buildSnippet(props, physics, matched)
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const text = { searchPlaceholder: t.search, emptyLabel: t.empty, clearLabel: t.clear }
  const physicsProps = { ...physics }

  return (
    <ComponentDetailLayout
      id="select"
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
                <SelectControl label={t.fields.variant} options={VARIANTS.map((v) => ({ value: v, label: t.variantNames[v] }))} value={props.variant} onChange={(variant) => patch({ variant })} />
                <SegmentedControl label={t.fields.size} options={SIZES.map((s) => ({ value: s, label: s.toUpperCase() }))} value={props.size} onChange={(size) => patch({ size })} />
                <TextField label={t.fields.label} value={props.label} onChange={(label) => patch({ label })} />
                <TextField label={t.fields.placeholder} value={props.placeholder} onChange={(placeholder) => patch({ placeholder })} />
                <ToggleControl label={t.fields.disabled} checked={props.disabled} onChange={(disabled) => patch({ disabled })} />
                <ToggleControl label={t.fields.clearable} checked={props.clearable} onChange={(clearable) => patch({ clearable })} />
              </InspectorGroup>

              <InspectorGroup title={t.sections.liquid} defaultOpen>
                <SelectControl
                  customLabel={t.custom} label={t.preset}
                  options={(Object.keys(SELECT_PRESETS) as MagmaSelectPreset[]).map((id) => ({ value: id, label: t.presetNames[id] }))}
                  value={(matched ?? 'none') as MagmaSelectPreset} onChange={choosePreset}
                />
                <ToggleControl label={t.liquidProps.highlight} checked={physics.liquid} onChange={setPhys('liquid')} />
                <ToggleControl label={t.liquidProps.opening} checked={physics.bridge} onChange={setPhys('bridge')} />
              </InspectorGroup>

              <InspectorGroup title={t.sections.advanced}>
                <Slider label={t.liquidProps.stretch} unit="%" min={0} max={60} step={1} value={physics.stretch} onValueChange={setPhys('stretch')} />
                <Slider label={t.liquidProps.viscosity} unit="%" min={0} max={60} step={1} value={physics.viscosity} onValueChange={setPhys('viscosity')} />
                <Slider label={t.liquidProps.elasticity} unit="%" min={0} max={40} step={1} value={physics.elasticity} onValueChange={setPhys('elasticity')} />
                <Slider label={t.liquidProps.duration} unit="ms" min={80} max={650} step={10} value={physics.duration} onValueChange={setPhys('duration')} />
                <ToggleControl label={t.accent} checked={props.accent} onChange={(accent) => patch({ accent })} />
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={styles.box}>
            <MagmaSelect
              key={`${resetKey}-${props.variant}`}
              {...text} {...physicsProps}
              variant={props.variant} size={props.size} label={props.label} placeholder={props.placeholder}
              options={options} disabled={props.disabled} clearable={props.clearable} accent={props.accent}
              defaultValue={props.variant === 'multiple' ? ['graphite', 'magma'] : 'graphite'}
            />
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={code} />}
      variants={
        <ComponentVariants
          items={VARIANTS.map((v) => ({
            name: t.variantNames[v],
            node: (
              <div className={styles.variant}>
                <MagmaSelect {...text} variant={v} label={t.variantNames[v]} placeholder={t.placeholder} options={options}
                  defaultValue={v === 'multiple' ? ['graphite', 'magma'] : 'graphite'} />
              </div>
            ),
          }))}
        />
      }
      examples={<ComponentExamples><GummyFriends /></ComponentExamples>}
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const SelectDetailPage = () => <SelectDetail key={useLanguage().language} />
