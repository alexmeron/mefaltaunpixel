import { Check, Copy, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { ComponentCode, ComponentDetailLayout, ComponentExamples, ComponentInspector, ComponentPlayground, ComponentVariants, InspectorGroup } from '../detail'
import { getDetailCopy } from '../detail/copy'
import { SegmentedControl, SelectControl, ToggleControl } from '../inspector'
import { IconTip } from '../slider/IconTip'
import { Slider, Tabs, TABS_PRESETS } from '../ui'
import type { TabsParams, TabsPresetId, TabsVariant } from '../ui'
import { getCopy } from './copy'
import { MagmaSound } from './MagmaSound'
import soundStyles from './TabsDetail.module.css'
import { buildJson, buildSnippet, type TabsPlayground } from './snippet'

const VARIANTS: TabsVariant[] = ['pill', 'standard', 'underline']
const INITIAL: TabsPlayground = { variant: 'pill', accent: false, motion: 'magma' }
/** Slider ranges of the reference's controls. */
const RANGES: { key: keyof TabsParams; unit: string; min: number; max: number; step: number; only?: 'wave' | 'neck' }[] = [
  { key: 'duration', unit: 'ms', min: 180, max: 850, step: 10 },
  { key: 'adhesion', unit: '%', min: 0, max: 100, step: 1 },
  { key: 'residue', unit: '%', min: 0, max: 100, step: 1 },
  { key: 'release', unit: '%', min: 0, max: 100, step: 1 },
  { key: 'neck', unit: '%', min: 5, max: 100, step: 1, only: 'neck' },
  { key: 'elasticity', unit: '%', min: 0, max: 100, step: 1 },
  { key: 'amplitude', unit: 'px', min: 0, max: 10, step: 0.25, only: 'wave' },
  { key: 'frequency', unit: '', min: 0.2, max: 2.5, step: 0.1, only: 'wave' },
  { key: 'decay', unit: '', min: 0.1, max: 1, step: 0.05, only: 'wave' },
]

const matchPreset = (variant: TabsVariant, m: TabsParams): TabsPresetId | null =>
  (Object.keys(TABS_PRESETS[variant]) as TabsPresetId[]).find((id) =>
    (Object.keys(m) as (keyof TabsParams)[]).every((k) => TABS_PRESETS[variant][id][k] === m[k])) ?? null

const TabsDetail = () => {
  const { language } = useLanguage()
  const t = getCopy(language)

  const [props, setProps] = useState<TabsPlayground>(INITIAL)
  const [motion, setMotion] = useState<TabsParams>({ ...TABS_PRESETS.pill.magma })
  const [slow, setSlow] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [value, setValue] = useState('0')
  const [copied, setCopied] = useState(false)
  const [key, setKey] = useState(0)
  const timer = useRef(0)

  const items = t.demoTabs.map((label, i) => ({ value: String(i), label }))
  const matched = matchPreset(props.variant, motion)
  const standard = props.motion === 'standard'
  // Standard motion has its own, fixed duration: the Silk preset's.
  const duration = standard ? TABS_PRESETS[props.variant].silk.duration : motion.duration
  const setMotionKey = (k: keyof TabsParams) => (v: number) => setMotion((m) => ({ ...m, [k]: v }))

  const selectVariant = (variant: TabsVariant) => {
    setPlaying(false)
    setProps((p) => ({ ...p, variant }))
    setMotion({ ...TABS_PRESETS[variant].magma })
  }

  // Autoplay: the reference's sequence, one move after another.
  useEffect(() => {
    if (!playing) return
    const seq = [1, 2, 3, 0, 2, 1, 3, 0]
    let n = 0, current = Number(value)
    const next = () => {
      if (seq[n % seq.length] === current) n++
      current = seq[n++ % seq.length]
      setValue(String(current))
    }
    next()
    const id = window.setInterval(next, duration * (slow && !standard ? 3.5 : 1) * (props.variant === 'underline' ? 1.45 : 1) + 600)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, slow, duration, standard, props.variant])

  const reset = () => {
    setPlaying(false)
    setProps(INITIAL)
    setMotion({ ...TABS_PRESETS.pill.magma })
    setSlow(false)
    setValue('0')
    setKey((k) => k + 1)
  }

  const copyConfig = () => {
    navigator.clipboard?.writeText(buildJson(props, motion)).then(() => {
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1600)
    })
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])

  // In standard motion the liquid values are not passed at all, so the standard table decides.
  const tabsProps = standard ? { variant: props.variant, accent: props.accent, motion: props.motion } : { variant: props.variant, accent: props.accent, motion: props.motion, slow, ...motion }

  return (
    <ComponentDetailLayout
      id="tabs"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={
            <>
              <IconTip label={playing ? t.pause : t.play} pressed={playing} onClick={() => setPlaying((v) => !v)}>
                {playing ? <Pause /> : <Play />}
              </IconTip>
              <IconTip label={copied ? t.copied : t.copyConfig} onClick={copyConfig}>
                {copied ? <Check /> : <Copy />}
              </IconTip>
            </>
          }
          footer={<p className={soundStyles.hint}>{t.hint}</p>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={reset}>
              <InspectorGroup title={t.sections.appearance} defaultOpen>
                <SelectControl label={t.fields.variant} options={VARIANTS.map((v) => ({ value: v, label: t.variantNames[v] }))} value={props.variant} onChange={selectVariant} />
                <ToggleControl label={t.fields.accent} checked={props.accent} onChange={(accent) => setProps((p) => ({ ...p, accent }))} />
                <SegmentedControl label={t.fields.motion} options={(['magma', 'standard'] as const).map((m) => ({ value: m, label: t.motionNames[m] }))} value={props.motion} onChange={(m) => { setPlaying(false); setProps((p) => ({ ...p, motion: m })) }} />
              </InspectorGroup>

              {!standard && <>
              <InspectorGroup title={t.sections.liquid} defaultOpen>
                <SelectControl
                  customLabel={t.custom}
                  label={t.preset}
                  options={(Object.keys(TABS_PRESETS[props.variant]) as TabsPresetId[]).map((id) => ({ value: id, label: t.presetNames[id] }))}
                  value={(matched ?? 'none') as TabsPresetId}
                  onChange={(id) => setMotion({ ...TABS_PRESETS[props.variant][id] })}
                />
                <ToggleControl label={t.fields.slow} checked={slow} onChange={setSlow} />
              </InspectorGroup>

              <InspectorGroup title={t.sections.advanced}>
                {RANGES.filter((r) => !(r.only === 'wave' && props.variant !== 'underline') && !(r.only === 'neck' && props.variant === 'underline')).map((r) => (
                  <Slider key={r.key} label={t.motion[r.key]} unit={r.unit || undefined} min={r.min} max={r.max} step={r.step} value={motion[r.key]} onValueChange={setMotionKey(r.key)} />
                ))}
              </InspectorGroup>
              </>}
            </ComponentInspector>
          }
        >
          <Tabs key={key} aria-label="Tabs" {...tabsProps} items={items} value={value} onValueChange={(v) => { setPlaying(false); setValue(v) }} />
        </ComponentPlayground>
      }
      code={<ComponentCode code={buildSnippet(props, motion)} />}
      variants={
        <ComponentVariants
          items={VARIANTS.map((v) => ({
            name: t.variantNames[v],
            node: <Tabs variant={v} aria-label={t.variantNames[v]} items={items} defaultValue="0" accent={props.accent} />,
          }))}
        />
      }
      examples={
        <ComponentExamples>
          <MagmaSound tabsProps={tabsProps} copy={t.sound} />
        </ComponentExamples>
      }
    />
  )
}

// A fresh playground when the language changes, so labels follow it.
export const TabsDetailPage = () => <TabsDetail key={useLanguage().language} />
