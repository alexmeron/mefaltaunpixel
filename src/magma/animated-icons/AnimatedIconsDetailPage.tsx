import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from '../detail/copy'
import { ComponentDetailLayout, ComponentInspector, ComponentPlayground, InspectorGroup } from '../detail'
import { ANIMATED_ICON_DEFAULTS, AnimatedIconGrid, Slider } from '../ui'
import type { AnimatedIconPhysics } from '../ui'
import { animatedIconsText } from './copy'

const FIELDS = ['elasticity', 'viscosity', 'amplitude'] as const

export function AnimatedIconsDetailPage() {
  const { language } = useLanguage()
  const t = animatedIconsText(language)
  const [physics, setPhysics] = useState<AnimatedIconPhysics>(ANIMATED_ICON_DEFAULTS)
  const [resetKey, setResetKey] = useState(0)

  return (
    <ComponentDetailLayout
      id="animated-icons"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={() => { setPhysics(ANIMATED_ICON_DEFAULTS); setResetKey((k) => k + 1) }}>
              <InspectorGroup title={t.group} defaultOpen>
                {FIELDS.map((key) => (
                  <Slider key={key} label={t.fields[key]} min={0} max={100} step={1} value={physics[key]} onValueChange={(v) => setPhysics((p) => ({ ...p, [key]: Math.round(v) }))} />
                ))}
              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <AnimatedIconGrid physics={physics} labels={t.icons} resetKey={resetKey} />
        </ComponentPlayground>
      }
    />
  )
}
