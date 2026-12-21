import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { InspectorRow, SelectControl, ToggleControl } from '../inspector'
import {
  ACTIVITY_APPEARANCES, ACTIVITY_COPY, ACTIVITY_LIMITS, ACTIVITY_VARIANTS, MagmaActivity, MagmaInput, Slider, scope,
} from '../ui'
import { IconTip } from '../slider/IconTip'
import { activityText } from './copy'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './ActivityDetail.module.css'

const times = (v: number) => `${+v.toFixed(2)}×`

function ActivityDetail() {
  const { language } = useLanguage()
  const t = activityText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [copied, setCopied] = useState(false)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })

  return (
    <ComponentDetailLayout
      id="activity"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => setProps(PLAYGROUND_DEFAULTS)}>
              <InspectorGroup title={t.sections.properties} defaultOpen>
                <SelectControl
                  label={t.fields.variant} options={ACTIVITY_VARIANTS.map((v) => ({ value: v, label: t.variantNames[v] }))} value={props.variant}
                  onChange={(variant) => patch({ variant, label: ACTIVITY_COPY[variant].label, description: ACTIVITY_COPY[variant].description })}
                />
                <SelectControl label={t.fields.appearance} options={ACTIVITY_APPEARANCES.map((a) => ({ value: a, label: t.appearanceNames[a] }))} value={props.appearance} onChange={(appearance) => patch({ appearance })} />
                <SelectControl
                  label={t.fields.state} options={[{ value: 'collapsed', label: t.stateNames.collapsed }, { value: 'expanded', label: t.stateNames.expanded }]}
                  value={props.expanded ? 'expanded' : 'collapsed'} onChange={(s) => patch({ expanded: s === 'expanded' })}
                />
                <ToggleControl label={t.fields.disabled} checked={props.disabled} onChange={(disabled) => patch({ disabled })} />
              </InspectorGroup>
              <InspectorGroup title={t.sections.motion} defaultOpen>
                <Slider label={t.fields.speed} min={ACTIVITY_LIMITS.speed[0]} max={ACTIVITY_LIMITS.speed[1]} step={0.05} value={props.speed} formatValue={times} onValueChange={(speed) => patch({ speed })} />
                <Slider label={t.fields.transition} min={ACTIVITY_LIMITS.transition[0]} max={ACTIVITY_LIMITS.transition[1]} step={0.05} value={props.transition} formatValue={times} onValueChange={(transition) => patch({ transition })} />
              </InspectorGroup>
              <InspectorGroup title={t.sections.content} defaultOpen>
                <InspectorRow label={t.fields.label}>
                  <MagmaInput aria-label={t.fields.label} size="sm" value={props.label} onValueChange={(label) => patch({ label })} />
                </InspectorRow>
                <InspectorRow label={t.fields.description}>
                  <MagmaInput aria-label={t.fields.description} size="sm" value={props.description} onValueChange={(description) => patch({ description })} />
                </InspectorRow>
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          {/* Click on the canvas, outside the component, collapses it; the inspector never does. */}
          <div className={`${scope.scope} ${styles.box}`} onClick={(e) => { if (props.expanded && !(e.target as HTMLElement).closest('button')) patch({ expanded: false }) }}>
            <MagmaActivity
              variant={props.variant} appearance={props.appearance} expanded={props.expanded} onExpandedChange={(expanded) => patch({ expanded })}
              speed={props.speed} transition={props.transition} label={props.label} description={props.description} disabled={props.disabled} outsideClose={false}
            />
            <p className={styles.tagline}>{t.tagline}</p>
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={buildSnippet(props)} />}
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const ActivityDetailPage = () => <ActivityDetail key={useLanguage().language} />
