import { useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentExamples, ComponentInspector, ComponentPlayground, ComponentVariants, InspectorGroup } from '../detail'
import { Button, FileUpload, Slider, scope } from '../ui'
import type { FileUploadHandle } from '../ui'
import { IconTip } from '../slider/IconTip'
import { SAMPLE_FILES, fileUploadText } from './copy'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import { UploadDialog } from './UploadDialog'
import styles from './FileUpload.module.css'

function FileUploadDetail() {
  const { language } = useLanguage()
  const t = fileUploadText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [copied, setCopied] = useState(false)
  const api = useRef<FileUploadHandle>(null)
  const next = useRef(0)
  const sample = () => SAMPLE_FILES[next.current++ % SAMPLE_FILES.length]
  const patch = (n: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...n }))
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const physics = { amplitude: props.amplitude, viscosity: props.viscosity / 100 }

  return (
    <ComponentDetailLayout
      id="file-upload"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => { setProps(PLAYGROUND_DEFAULTS); api.current?.reset() }}>
              <InspectorGroup title={t.sections.liquid} defaultOpen>
                <Slider label={t.fields.amplitude} min={0} max={40} step={1} value={props.amplitude} onValueChange={(amplitude) => patch({ amplitude: Math.round(amplitude) })} />
                <Slider label={t.fields.viscosity} unit="%" min={0} max={100} step={1} value={props.viscosity} onValueChange={(viscosity) => patch({ viscosity: Math.round(viscosity) })} />
                <Slider label={t.fields.speed} unit="×" min={0.5} max={2} step={0.25} value={props.speed} onValueChange={(speed) => patch({ speed })} />
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={`${scope.scope} ${styles.box}`}>
            <FileUpload ref={api} labels={t.labels} physics={physics} speed={props.speed} />
            <div className={styles.sim}>
              <Button variant="secondary" size="sm" onClick={() => api.current?.add([sample()])}>{t.sim.add}</Button>
              <Button variant="secondary" size="sm" onClick={() => api.current?.add([sample(), sample(), sample()])}>{t.sim.three}</Button>
              <Button variant="secondary" size="sm" onClick={() => api.current?.add([sample()], true)}>{t.sim.fail}</Button>
              <Button variant="secondary" size="sm" onClick={() => api.current?.reset()}>{t.sim.reset}</Button>
            </div>
            <p className={styles.hint}>{t.hint}</p>
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={buildSnippet(props)} />}
      variants={
        <ComponentVariants
          title={t.statesTitle}
          items={[
            { name: t.states.empty, node: <div className={`${scope.scope} ${styles.state}`}><FileUpload labels={t.labels} /></div> },
            { name: t.states.uploading, node: <div className={`${scope.scope} ${styles.state}`}><FileUpload labels={t.labels} speed={0.15} initial={[{ file: SAMPLE_FILES[1], state: 'uploading', progress: 0.42 }]} /></div> },
            { name: t.states.complete, node: <div className={`${scope.scope} ${styles.state}`}><FileUpload labels={t.labels} initial={[{ file: SAMPLE_FILES[0], state: 'done' }]} /></div> },
            { name: t.states.failed, node: <div className={`${scope.scope} ${styles.state}`}><FileUpload labels={t.labels} initial={[{ file: SAMPLE_FILES[2], state: 'failed', progress: 0.64 }]} /></div> },
          ]}
        />
      }
      examples={
        <ComponentExamples>
          <div className={`${scope.scope} ${styles.example}`}>
            <h4 className={styles.exampleTitle}>{t.example.title}</h4>
            <UploadDialog />
            <p className={styles.hint}>{t.example.hint}</p>
          </div>
        </ComponentExamples>
      }
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const FileUploadDetailPage = () => <FileUploadDetail key={useLanguage().language} />
