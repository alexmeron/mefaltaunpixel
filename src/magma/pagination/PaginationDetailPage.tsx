import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentCode, ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { SegmentedControl } from '../inspector'
import { MagmaPagination, PAGINATION_DEFAULTS, Slider, scope } from '../ui'
import type { MagmaPaginationVariant, MotionMode } from '../ui'
import { IconTip } from '../slider/IconTip'
import { paginationText } from './copy'
import { PLAYGROUND_DEFAULTS, buildJson, buildSnippet, type PlaygroundProps } from './snippet'
import styles from './PaginationDetail.module.css'

const VARIANTS: MagmaPaginationVariant[] = ['complete', 'compact']
const MOTIONS: MotionMode[] = ['magma', 'standard']

function PaginationDetail() {
  const { language } = useLanguage()
  const t = paginationText(language)
  const [props, setProps] = useState<PlaygroundProps>(PLAYGROUND_DEFAULTS)
  const [copied, setCopied] = useState(false)
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }))
  const code = buildSnippet(props)
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600) })
  const liquid = props.variant === 'complete' && props.motion === 'magma'
  const slider = (key: 'stretch' | 'viscosity' | 'elasticity', label: string, max: number) => (
    <Slider label={label} unit="%" min={0} max={max} step={1} value={props[key]} onValueChange={(v) => patch({ [key]: v })} />
  )

  return (
    <ComponentDetailLayout
      id="pagination"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={<IconTip label={copied ? t.copied : t.copyConfig} onClick={() => copy(buildJson(props))}>{copied ? <Check /> : <Copy />}</IconTip>}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => setProps(PLAYGROUND_DEFAULTS)}>
              <InspectorGroup title={t.sections.pagination} defaultOpen>
                <SegmentedControl
                  label={t.fields.variant} options={VARIANTS.map((v) => ({ value: v, label: t.variantNames[v] }))} value={props.variant}
                  onChange={(variant) => patch({ variant, duration: PAGINATION_DEFAULTS.duration[variant] })}
                />
                {props.variant === 'complete' && (
                  <SegmentedControl
                    label={t.fields.motion} options={MOTIONS.map((m) => ({ value: m, label: t.motionNames[m] }))} value={props.motion}
                    onChange={(motion) => patch({ motion })}
                  />
                )}
                <Slider label={t.fields.total} min={1} max={99} step={1} value={props.total} onValueChange={(total) => patch({ total, page: Math.min(props.page, total) })} />
                <Slider label={t.fields.page} min={1} max={props.total} step={1} value={Math.min(props.page, props.total)} onValueChange={(page) => patch({ page })} />
                <Slider label={t.fields.duration} unit="ms" min={120} max={800} step={10} value={props.duration} onValueChange={(duration) => patch({ duration })} />
              </InspectorGroup>
              {liquid && (
                <InspectorGroup title={t.sections.liquid} defaultOpen>
                  {slider('stretch', t.fields.stretch, 40)}
                  {slider('viscosity', t.fields.viscosity, 60)}
                  {slider('elasticity', t.fields.elasticity, 40)}
                </InspectorGroup>
              )}
            </ComponentInspector>
          }
        >
          <div className={`${scope.scope} ${styles.box}`}>
            <MagmaPagination
              labels={t.labels} summary={t.summary} variant={props.variant} motion={props.motion} total={props.total} duration={props.duration}
              stretch={props.stretch} viscosity={props.viscosity} elasticity={props.elasticity}
              page={Math.min(props.page, props.total)} onPageChange={(page) => patch({ page })}
            />
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={code} />}
    />
  )
}

// A fresh playground when the language changes, so labels and defaults follow it.
export const PaginationDetailPage = () => <PaginationDetail key={useLanguage().language} />
