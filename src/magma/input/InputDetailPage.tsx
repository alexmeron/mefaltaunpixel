import { useState } from 'react'
import { Check, Copy, Info, Mail } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentExamples, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { ComponentSection } from '../detail/ComponentSection'
import { SegmentedControl, ToggleControl } from '../inspector'
import { MagmaInput, scope } from '../ui'
import type { MagmaInputLabelMode, MagmaInputSize, MagmaInputState } from '../ui'
import { IconTip } from '../slider/IconTip'
import { inputText } from './copy'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './InputDetail.module.css'

const SIZES: MagmaInputSize[] = ['sm', 'md', 'lg', 'xl']
const LABEL_MODES: MagmaInputLabelMode[] = ['static', 'floating']
const STATES: MagmaInputState[] = ['default', 'error', 'success']

function InputDetail() {
  const { language } = useLanguage()
  const t = inputText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [value, setValue] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const [copied, setCopied] = useState(false)

  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const reset = () => { setProps(PLAYGROUND_DEFAULTS); setValue(''); setResetKey((k) => k + 1) }
  const code = buildSnippet(props, t)
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const message = props.state === 'error' ? t.invalid : props.state === 'success' ? t.verified : props.description ? t.hint : undefined
  const S = t.states.items

  return (
    <ComponentDetailLayout
      id="input"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={reset}>
              <InspectorGroup title={t.sections.appearance} defaultOpen>
                <SegmentedControl label={t.fields.size} options={SIZES.map((s) => ({ value: s, label: s.toUpperCase() }))} value={props.size} onChange={(size) => patch({ size })} />
                <SegmentedControl label={t.fields.state} options={STATES.map((s) => ({ value: s, label: t.stateNames[s] }))} value={props.state} onChange={(state) => patch({ state })} />
                <ToggleControl label={t.fields.label} checked={props.label} onChange={(label) => patch({ label })} />
                <SegmentedControl label={t.fields.labelMode} options={LABEL_MODES.map((m) => ({ value: m, label: t.labelModeNames[m] }))} value={props.labelMode} onChange={(labelMode) => patch({ labelMode })} />
                <ToggleControl label={t.fields.description} checked={props.description} onChange={(description) => patch({ description })} />
                <ToggleControl label={t.fields.leading} checked={props.leading} onChange={(leading) => patch({ leading })} />
                <ToggleControl label={t.fields.trailing} checked={props.trailing} onChange={(trailing) => patch({ trailing })} />
                <ToggleControl label={t.fields.clearable} checked={props.clearable} onChange={(clearable) => patch({ clearable })} />
                <ToggleControl label={t.fields.counter} checked={props.counter} onChange={(counter) => patch({ counter })} />
                <ToggleControl label={t.fields.disabled} checked={props.disabled} onChange={(disabled) => patch({ disabled })} />
                <ToggleControl label={t.fields.readOnly} checked={props.readOnly} onChange={(readOnly) => patch({ readOnly })} />
                <ToggleControl label={t.fields.accent} checked={props.accent} onChange={(accent) => patch({ accent })} />
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={styles.box}>
            <MagmaInput
              key={resetKey}
              size={props.size} state={props.state} label={props.label ? t.label : undefined} labelMode={props.labelMode} aria-label={t.label} description={message}
              placeholder={t.placeholder} leading={props.leading ? <Mail /> : undefined} trailing={props.trailing ? <Info /> : undefined}
              clearable={props.clearable} clearLabel={t.clear} counter={props.counter} disabled={props.disabled} readOnly={props.readOnly}
              accent={props.accent} value={value} onValueChange={setValue}
            />
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={code} />}
      variants={
        <ComponentSection title={t.states.title} description={t.states.desc}>
          <div className={`${scope.scope} ${styles.states}`}>
            <MagmaInput label={S.default[0]} placeholder={S.default[1]} clearLabel={t.clear} />
            <MagmaInput label={S.filled[0]} defaultValue={S.filled[1]} clearLabel={t.clear} />
            <MagmaInput label={S.error[0]} defaultValue="alex@" state="error" description={S.error[1]} clearLabel={t.clear} />
            <MagmaInput label={S.success[0]} defaultValue="alex@example.com" state="success" description={S.success[1]} clearLabel={t.clear} />
            <MagmaInput label={S.disabled[0]} placeholder={S.disabled[1]} disabled />
            <MagmaInput label={S.readOnly[0]} defaultValue={S.readOnly[1]} readOnly />
          </div>
        </ComponentSection>
      }
      examples={
        <ComponentExamples>
          <form className={`${scope.scope} ${styles.form}`} onSubmit={(e) => e.preventDefault()} aria-labelledby="mg-personal">
            <h4 id="mg-personal" className={styles.title}>{t.form.title}</h4>
            <MagmaInput label={t.form.name} placeholder={t.form.namePh} clearLabel={t.clear} />
            <MagmaInput label={t.form.email} placeholder={t.form.emailPh} type="email" leading={<Mail />} clearLabel={t.clear} />
            <MagmaInput label={t.form.username} placeholder={t.form.usernamePh} description={t.form.usernameHelp} counter clearLabel={t.clear} />
          </form>
        </ComponentExamples>
      }
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const InputDetailPage = () => <InputDetail key={useLanguage().language} />
