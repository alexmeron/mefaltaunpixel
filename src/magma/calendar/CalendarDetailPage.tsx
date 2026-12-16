import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentExamples, ComponentInspector, ComponentPlayground, ComponentVariants, InspectorGroup } from '../detail'
import { SegmentedControl, ToggleControl } from '../inspector'
import { MagmaCalendar, Slider, scope, defaultSelection } from '../ui'
import type { CalendarBehaviour, CalendarMode } from '../ui'
import { IconTip } from '../slider/IconTip'
import { calendarText } from './copy'
import { BEHAVIOURS, PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import { TripPlanner } from './TripPlanner'
import styles from './CalendarDetail.module.css'

const MODES: CalendarMode[] = ['single', 'range']
const FIELD: Record<CalendarBehaviour, 'organic' | 'weeks' | 'indicator' | 'drag' | 'month'> = {
  organicConnections: 'organic', weekTransfer: 'weeks', liquidIndicator: 'indicator', dragToSelect: 'drag', monthTransition: 'month',
}

export function CalendarDetailPage() {
  const { language } = useLanguage()
  const t = calendarText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  // Only Reset changes this key: the calendar keeps its selection and month while the controls move.
  const [run, setRun] = useState(0)
  const [copied, setCopied] = useState(false)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const common = { locale: t.locale, labels: t.labels }

  return (
    <ComponentDetailLayout
      id="calendar"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => { setProps(PLAYGROUND_DEFAULTS); setRun((n) => n + 1) }}>
              <InspectorGroup title={t.sections.selection} defaultOpen>
                <SegmentedControl label={t.fields.mode} options={MODES.map((m) => ({ value: m, label: t.modes[m] }))} value={props.mode} onChange={(mode) => patch({ mode })} />
              </InspectorGroup>
              <InspectorGroup title={t.sections.behaviours} defaultOpen>
                {BEHAVIOURS[props.mode].map((k) => <ToggleControl key={k} label={t.fields[FIELD[k]]} checked={props[k]} onChange={(v) => patch({ [k]: v })} />)}
              </InspectorGroup>
              <InspectorGroup title={t.sections.surface} defaultOpen>
                {props.mode === 'range' && <Slider label={t.fields.variation} min={0} max={100} step={1} unit="%" value={props.variation} disabled={!props.organicConnections} onValueChange={(variation) => patch({ variation })} />}
                <Slider label={t.fields.tension} min={0} max={100} step={1} unit="%" value={props.tension} onValueChange={(tension) => patch({ tension })} />
                <Slider label={t.fields.viscosity} min={0} max={100} step={1} unit="%" value={props.viscosity} onValueChange={(viscosity) => patch({ viscosity })} />
              </InspectorGroup>
              <InspectorGroup title={t.sections.advanced}>
                <ToggleControl label={t.fields.slow} checked={props.slowMotion} onChange={(slowMotion) => patch({ slowMotion })} />
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={styles.box}><MagmaCalendar key={run} {...props} {...common} /></div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={buildSnippet(props)} />}
      variants={
        <ComponentVariants
          title={t.statesTitle}
          items={[
            { name: t.states.single, node: <div className={`${scope.scope} ${styles.state}`}><MagmaCalendar mode="single" {...common} /></div> },
            { name: t.states.range, node: <div className={`${scope.scope} ${styles.state}`}><MagmaCalendar mode="range" {...common} defaultValue={defaultSelection('range')} /></div> },
            { name: t.states.empty, node: <div className={`${scope.scope} ${styles.state}`}><MagmaCalendar mode="range" {...common} defaultValue={{ start: null, end: null }} /></div> },
          ]}
        />
      }
      examples={<ComponentExamples><TripPlanner /></ComponentExamples>}
    />
  )
}
