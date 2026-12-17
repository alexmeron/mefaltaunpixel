import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { getCopy } from '../slider/copy'
import { Inspector, InspectorSection, ToggleControl } from '../inspector'
import { Slider, SLIDER_DEFAULTS, scope } from '../ui'

interface SliderConfig {
  liquid: boolean
  amplitude: number
  viscosity: number
  stiffness: number
  damping: number
  mass: number
}

// Initial values come from the component itself.
const INITIAL: SliderConfig = { ...SLIDER_DEFAULTS }

export function SliderDemo() {
  const [config, setConfig] = useState(INITIAL)
  const t = getCopy(useLanguage().language)
  const set = <K extends keyof SliderConfig>(key: K) => (value: SliderConfig[K]) =>
    setConfig((c) => ({ ...c, [key]: value }))

  return (
    <>
      <div className={scope.scope} style={{ width: 'min(340px, 100%)' }}>
        <Slider label={t.demo.default} defaultValue={64} unit="%" {...config} />
      </div>

      <Inspector title="Slider" onReset={() => setConfig(INITIAL)}>
        <InspectorSection title="Appearance">
          <ToggleControl label="Liquid" checked={config.liquid} onChange={set('liquid')} />
        </InspectorSection>
        <InspectorSection title="Motion">
          <Slider label="Amplitude" unit="px" min={0} max={80} step={1} value={config.amplitude} onValueChange={set('amplitude')} />
          <Slider label="Viscosity" min={0} max={1} step={0.01} value={config.viscosity} onValueChange={set('viscosity')} />
          <Slider label="Stiffness" min={50} max={500} step={1} value={config.stiffness} onValueChange={set('stiffness')} />
          <Slider label="Damping" min={5} max={50} step={1} value={config.damping} onValueChange={set('damping')} />
          <Slider label="Mass" min={0.1} max={3} step={0.1} value={config.mass} onValueChange={set('mass')} />
        </InspectorSection>
      </Inspector>
    </>
  )
}
