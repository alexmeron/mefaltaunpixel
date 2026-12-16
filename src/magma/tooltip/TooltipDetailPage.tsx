import { useEffect, useMemo, useState } from 'react'
import { Check, Copy, Pause, Play } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import {
  ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup,
} from '../detail'
import { ComponentSection } from '../detail/ComponentSection'
import { SelectControl, ToggleControl } from '../inspector'
import {
  Button, MagmaTooltip, Slider, TOOLTIP_PRESETS, TooltipGroup, TOOLTIP_TOOLS, matchTooltipPreset, scope,
} from '../ui'
import type { MagmaTooltipPhysics, MagmaTooltipPreset, MagmaTooltipVariant } from '../ui'
import { IconTip } from '../slider/IconTip'
import { tooltipText } from './copy'
import { PHYSICS_DEFAULTS, PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './TooltipDetail.module.css'

const VARIANTS: MagmaTooltipVariant[] = ['elastic', 'liquid', 'floating']
const LETTERS = ['A', 'B', 'C']

function TooltipDetail() {
  const { language } = useLanguage()
  const t = tooltipText(language)
  const tools = useMemo(() => TOOLTIP_TOOLS.map((tool, i) => ({ ...tool, label: t.tools[i] })), [t])

  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [physics, setPhysics] = useState<MagmaTooltipPhysics>(PHYSICS_DEFAULTS)
  const [resetKey, setResetKey] = useState(0)
  const [copied, setCopied] = useState(false)

  // Variants: three toolbars driven together.
  const group = useMemo(() => new TooltipGroup(), [])
  const [sync, setSync] = useState(false)
  const [slow, setSlow] = useState(false)
  const [playing, setPlaying] = useState(false)
  useEffect(() => group.watchPlaying(setPlaying), [group])
  useEffect(() => { group.setSync(sync) }, [group, sync])

  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const setPhys = <K extends keyof MagmaTooltipPhysics>(key: K) => (value: MagmaTooltipPhysics[K]) => setPhysics((p) => ({ ...p, [key]: value }))
  const matched = matchTooltipPreset(physics)
  const choosePreset = (id: MagmaTooltipPreset) => setPhysics({ ...TOOLTIP_PRESETS[id] })
  const reset = () => { setProps(PLAYGROUND_DEFAULTS); setPhysics(PHYSICS_DEFAULTS); setResetKey((k) => k + 1) }

  const code = buildSnippet(props, physics, matched)
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })

  return (
    <ComponentDetailLayout
      id="tooltip"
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
                <Slider label={t.fields.offset} unit="px" min={5} max={26} step={1} value={props.offset} onValueChange={(offset) => patch({ offset })} />
                <Slider label={t.fields.delay} unit="ms" min={0} max={600} step={10} value={props.delay} onValueChange={(delay) => patch({ delay })} />
              </InspectorGroup>

              <InspectorGroup title={t.sections.liquid} defaultOpen>
                <SelectControl
                  customLabel={t.custom} label={t.preset}
                  options={(Object.keys(TOOLTIP_PRESETS) as MagmaTooltipPreset[]).map((id) => ({ value: id, label: t.presetNames[id] }))}
                  value={(matched ?? 'none') as MagmaTooltipPreset} onChange={choosePreset}
                />
                <ToggleControl label={t.fields.shared} checked={props.shared} onChange={(shared) => patch({ shared })} />
              </InspectorGroup>

              <InspectorGroup title={t.sections.advanced}>
                <Slider label={t.liquidProps.duration} unit="ms" min={100} max={700} step={10} value={physics.duration} onValueChange={setPhys('duration')} />
                <Slider label={t.liquidProps.stretch} unit="%" min={0} max={100} step={1} value={physics.stretch} onValueChange={setPhys('stretch')} />
                <Slider label={t.liquidProps.viscosity} unit="%" min={0} max={100} step={1} value={physics.viscosity} onValueChange={setPhys('viscosity')} />
                <Slider label={t.liquidProps.elasticity} unit="%" min={0} max={100} step={1} value={physics.elasticity} onValueChange={setPhys('elasticity')} />
                <Slider label={t.liquidProps.arrowStretch} unit="%" min={0} max={100} step={1} value={physics.arrowStretch} onValueChange={setPhys('arrowStretch')} />
                <Slider label={t.liquidProps.magnetism} unit="%" min={0} max={100} step={1} value={physics.magnetism} onValueChange={setPhys('magnetism')} />
                <ToggleControl label={t.fields.accent} checked={props.accent} onChange={(accent) => patch({ accent })} />
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={styles.box}>
            <MagmaTooltip
              key={`${resetKey}-${props.variant}`}
              aria-label={t.toolbar} tools={tools} variant={props.variant} offset={props.offset} delay={props.delay}
              shared={props.shared} accent={props.accent} {...physics}
            />
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={code} />}
      variants={
        <ComponentSection title={getDetailCopy(language).variants}>
          <div className={`${scope.scope} ${styles.variants}`}>
            <div className={styles.controls}>
              <div className={styles.toggles}>
                <ToggleControl label={t.sync} checked={sync} onChange={setSync} />
                <ToggleControl label={t.slow} checked={slow} onChange={setSlow} />
              </div>
              <Button size="sm" variant="secondary" startIcon={playing ? <Pause /> : <Play />} onClick={() => group.play()}>{playing ? t.pause : t.compare}</Button>
            </div>
            {VARIANTS.map((v, i) => (
              <section key={v} className={styles.card}>
                <div className={styles.cardTitle}><span className={styles.letter}>{LETTERS[i]}</span>{t.variantNames[v]}</div>
                <p className={styles.cardDesc}>{t.variantDesc[v]}</p>
                <MagmaTooltip aria-label={t.variantNames[v]} tools={tools} variant={v} group={group} slow={slow} />
              </section>
            ))}
            <p className={styles.hint}>{t.hint}</p>
          </div>
        </ComponentSection>
      }
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const TooltipDetailPage = () => <TooltipDetail key={useLanguage().language} />
