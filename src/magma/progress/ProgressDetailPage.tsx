import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentExamples, ComponentInspector, ComponentPlayground, ComponentVariants, InspectorGroup } from '../detail'
import { SegmentedControl, ToggleControl } from '../inspector'
import { Button, PROGRESS_RANGES, Slider, scope } from '../ui'
import { IconTip } from '../slider/IconTip'
import { progressText } from './copy'
import { DownloadPanel } from './DownloadPanel'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import { ProgressExamples } from './ProgressExamples'
import { useDownload } from './useDownload'
import { MagmaProgress } from '../ui'
import styles from './ProgressDetail.module.css'

export function ProgressDetailPage() {
  const { language } = useLanguage()
  const t = progressText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [copied, setCopied] = useState(false)
  const dl = useDownload(props.slowMotion)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const R = PROGRESS_RANGES
  const standard = props.motion === 'standard'
  // In standard motion the liquid values are not passed at all, so the standard table decides.
  const { fluidity, bodyMotion, amplitude, viscosity, surfaceTension, ...rest } = props
  const progressProps = standard ? rest : { ...rest, fluidity, bodyMotion, amplitude, viscosity, surfaceTension }

  return (
    <ComponentDetailLayout
      id="progress"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props, dl.value))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => { setProps(PLAYGROUND_DEFAULTS); dl.reset() }}>
              <InspectorGroup title={t.sections.appearance} defaultOpen>
                <SegmentedControl label={t.fields.motion} options={(['magma', 'standard'] as const).map((m) => ({ value: m, label: t.motionNames[m] }))} value={props.motion} onChange={(motion) => patch({ motion })} />
                <Slider label={t.fields.value} unit="%" min={0} max={100} step={1} value={Math.round(dl.value)} onValueChange={dl.set} />
                {!standard && <>
                <Slider label={t.fields.fluidity} unit="%" min={0} max={100} step={1} value={props.fluidity} onValueChange={(fluidity) => patch({ fluidity })} />
                <ToggleControl label={t.fields.body} checked={props.bodyMotion} onChange={(bodyMotion) => patch({ bodyMotion })} />
                </>}
              </InspectorGroup>
              {!standard && <InspectorGroup title={t.sections.advanced}>
                <Slider label={t.fields.amplitude} min={R.amplitude.min} max={R.amplitude.max} step={R.amplitude.step} value={props.amplitude} onValueChange={(amplitude) => patch({ amplitude })} />
                <Slider label={t.fields.viscosity} min={R.viscosity.min} max={R.viscosity.max} step={R.viscosity.step} value={props.viscosity} onValueChange={(viscosity) => patch({ viscosity })} />
                <Slider label={t.fields.tension} min={R.surfaceTension.min} max={R.surfaceTension.max} step={R.surfaceTension.step} value={props.surfaceTension} onValueChange={(surfaceTension) => patch({ surfaceTension })} />
              </InspectorGroup>}
              <InspectorGroup title={t.sections.motion} defaultOpen>
                <ToggleControl label={t.fields.slow} checked={props.slowMotion} onChange={(slowMotion) => patch({ slowMotion })} />
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={`${scope.scope} ${styles.box}`}>
            <DownloadPanel title={t.downloading} doneTitle={t.complete} label={t.label} value={dl.value} {...progressProps}>
              <div className={styles.controls}>
                <Button variant="primary" size="sm" onClick={dl.running ? dl.pause : dl.run}>{dl.running ? t.pause : t.run}</Button>
                <Button variant="secondary" size="sm" onClick={dl.reset}>{t.reset}</Button>
              </div>
            </DownloadPanel>
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={buildSnippet(props, dl.value, t.label)} />}
      variants={
        <ComponentVariants
          title={t.statesTitle}
          items={[
            { name: t.states.empty, node: <div className={`${scope.scope} ${styles.state}`}><MagmaProgress value={0} label={t.states.empty} /></div> },
            { name: t.states.progress, node: <div className={`${scope.scope} ${styles.state}`}><MagmaProgress value={60} label={t.states.progress} /></div> },
            { name: t.states.complete, node: <div className={`${scope.scope} ${styles.state}`}><MagmaProgress value={100} label={t.states.complete} /></div> },
          ]}
        />
      }
      examples={<ComponentExamples><ProgressExamples /></ComponentExamples>}
    />
  )
}
