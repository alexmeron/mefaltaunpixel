import { Check, Copy, Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, ComponentVariants, InspectorGroup } from '../detail'
import { getDetailCopy } from '../detail/copy'
import { SegmentedControl, SelectControl, ToggleControl } from '../inspector'
import { TextField } from '../slider/Fields'
import { IconTip } from '../slider/IconTip'
import styles from '../slider/SliderDetail.module.css'
import { Slider, Switch, SWITCH_PRESETS } from '../ui'
import type { SwitchHandle, SwitchPresetId, SwitchSize } from '../ui'
import { getCopy } from './copy'
import { buildJson, buildSnippet, type SwitchMotionConfig, type SwitchPlayground } from './snippet'

const INITIAL_PLAYGROUND: SwitchPlayground = { size: 'lg', label: '', checked: false, disabled: false, accent: true, motion: 'magma' }
const INITIAL_MOTION: SwitchMotionConfig = { ...SWITCH_PRESETS.magma }
const SIZES: SwitchSize[] = ['sm', 'md', 'lg', 'xl']

const matchPreset = (m: SwitchMotionConfig): SwitchPresetId | null =>
  (Object.keys(SWITCH_PRESETS) as SwitchPresetId[]).find((id) =>
    (Object.keys(SWITCH_PRESETS[id]) as (keyof SwitchMotionConfig)[]).every((k) => SWITCH_PRESETS[id][k] === m[k])) ?? null

const SwitchDetail = () => {
  const { language } = useLanguage()
  const t = getCopy(language)

  const [props, setProps] = useState<SwitchPlayground>(INITIAL_PLAYGROUND)
  const [motion, setMotion] = useState<SwitchMotionConfig>(INITIAL_MOTION)
  const [slow, setSlow] = useState(false)
  const [preview, setPreview] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [key, setKey] = useState(0)
  const [copied, setCopied] = useState(false)
  const handle = useRef<SwitchHandle>(null)
  const velocityEl = useRef<HTMLSpanElement>(null)
  const curvatureEl = useRef<HTMLSpanElement>(null)

  const patch = (next: Partial<SwitchPlayground>) => setProps((p) => ({ ...p, ...next }))
  const setMotionKey = (k: keyof SwitchMotionConfig) => (v: number) => setMotion((m) => ({ ...m, [k]: v }))
  const matched = matchPreset(motion)
  const standard = props.motion === 'standard'

  // Real simulation values, written straight to the DOM: the switch itself never re-renders per frame.
  const onLiquidUpdate = useCallback(({ velocity, curvature }: { velocity: number; curvature: number }) => {
    if (velocityEl.current) velocityEl.current.textContent = String(Math.round(velocity))
    if (curvatureEl.current) curvatureEl.current.textContent = curvature.toFixed(1)
  }, [])

  // Autoplay flips the switch on a timer, like the reference's play button.
  useEffect(() => {
    if (!playing) return
    const flip = () => setProps((p) => ({ ...p, checked: !p.checked }))
    flip()
    const id = window.setInterval(flip, slow ? 2800 : 1350)
    return () => window.clearInterval(id)
  }, [playing, slow])

  const endPreview = () => { setPreview(0); handle.current?.resume() }

  const reset = () => {
    setProps(INITIAL_PLAYGROUND)
    setMotion(INITIAL_MOTION)
    setSlow(false)
    setPreview(0)
    setPlaying(false)
    setKey((k) => k + 1) // a fresh switch, at rest
    onLiquidUpdate({ velocity: 0, curvature: 0 })
  }

  const copyConfig = () => {
    navigator.clipboard?.writeText(buildJson(props, motion)).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    })
  }

  return (
    <ComponentDetailLayout
      id="switch"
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
          footer={
            <dl className={styles.metrics}>
              <div><dt>{t.velocity}</dt><dd><span ref={velocityEl}>0</span> <small>px/s</small></dd></div>
              <div><dt>{t.curvature}</dt><dd><span ref={curvatureEl}>0.0</span> <small>px</small></dd></div>
            </dl>
          }
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={reset}>
              <InspectorGroup title={t.sections.appearance} defaultOpen>
                <SelectControl
                  label={t.fields.size}
                  options={SIZES.map((s) => ({ value: s, label: t.sizes[s] }))}
                  value={props.size}
                  onChange={(size) => patch({ size })}
                />
                <TextField label={t.fields.label} value={props.label} onChange={(label) => patch({ label })} />
                <ToggleControl label={t.fields.checked} checked={props.checked} onChange={(checked) => patch({ checked })} />
                <ToggleControl label={t.fields.disabled} checked={props.disabled} onChange={(disabled) => patch({ disabled })} />
                <ToggleControl label={t.fields.accent} checked={props.accent} onChange={(accent) => patch({ accent })} />
                <SegmentedControl label={t.fields.motion} options={(['magma', 'standard'] as const).map((m) => ({ value: m, label: t.motionNames[m] }))} value={props.motion} onChange={(m) => { patch({ motion: m }); setPlaying(false); setPreview(0) }} />
              </InspectorGroup>

              {!standard && <>

              <InspectorGroup title={t.sections.liquid} defaultOpen>
                <SelectControl
                  customLabel={t.custom}
                  label={t.preset}
                  options={(Object.keys(SWITCH_PRESETS) as SwitchPresetId[]).map((id) => ({ value: id, label: t.presetNames[id] }))}
                  value={(matched ?? 'none') as SwitchPresetId}
                  onChange={(id) => setMotion({ ...SWITCH_PRESETS[id] })}
                />
                <ToggleControl label={t.fields.slow} checked={slow} onChange={setSlow} />
                {/* Surface preview holds the surface bulged while you drag, and lets it go on release. */}
                <div onPointerUp={endPreview} onPointerCancel={endPreview} onKeyUp={endPreview} onBlur={endPreview}>
                  <Slider label={t.fields.preview} min={-100} max={100} step={1} value={preview} onValueChange={(v) => { setPreview(v); setPlaying(false); handle.current?.preview(v) }} />
                </div>
              </InspectorGroup>

              <InspectorGroup title={t.sections.advanced}>
                <Slider label={t.motion.amplitude} unit="px" min={0} max={48} step={1} value={motion.amplitude} onValueChange={setMotionKey('amplitude')} />
                <Slider label={t.motion.viscosity} min={0} max={1} step={0.01} value={motion.viscosity} onValueChange={setMotionKey('viscosity')} />
                <Slider label={t.motion.stiffness} min={30} max={500} step={5} value={motion.stiffness} onValueChange={setMotionKey('stiffness')} />
                <Slider label={t.motion.damping} min={3} max={50} step={1} value={motion.damping} onValueChange={setMotionKey('damping')} />
                <Slider label={t.motion.mass} min={0.1} max={3} step={0.1} value={motion.mass} onValueChange={setMotionKey('mass')} />
                <Slider label={t.motion.velocityRef} unit="px/s" min={100} max={1800} step={10} value={motion.velocityRef} onValueChange={setMotionKey('velocityRef')} />
                <Slider label={t.motion.adhesion} min={0} max={100} step={1} value={motion.adhesion} onValueChange={setMotionKey('adhesion')} />
                <Slider label={t.motion.impact} min={0} max={50} step={1} value={motion.impact} onValueChange={setMotionKey('impact')} />
                <Slider label={t.motion.tension} min={0} max={100} step={1} value={motion.tension} onValueChange={setMotionKey('tension')} />
                <Slider label={t.motion.asymmetry} min={0} max={100} step={1} value={motion.asymmetry} onValueChange={setMotionKey('asymmetry')} />
              </InspectorGroup>
              </>}
            </ComponentInspector>
          }
        >
          {/* Shown at 2.5x so the drop can be read: the component itself keeps its real sizes. */}
          <div className={styles.switchBox}>
            <Switch
              key={key}
              size={props.size}
              label={props.label || undefined}
              aria-label="Switch"
              checked={props.checked}
              onCheckedChange={(checked) => { patch({ checked }) }}
              disabled={props.disabled}
              accent={props.accent}
              motion={props.motion}
              timeScale={slow && !standard ? 0.3 : 1}
              onLiquidUpdate={onLiquidUpdate}
              controlRef={handle}
              {...(standard ? {} : motion)}
            />
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={buildSnippet(props, motion)} />}
      variants={
        <ComponentVariants
          items={SIZES.map((s) => ({ name: t.sizes[s], node: <Switch size={s} label={t.demoLabel} defaultChecked={s === 'lg'} /> }))}
        />
      }
    />
  )
}

// A fresh playground when the language changes, so labels follow it.
export const SwitchDetailPage = () => <SwitchDetail key={useLanguage().language} />
