import { useState } from 'react'
import { Inspector, InspectorSection, SegmentedControl, ToggleControl } from '../inspector'
import { Slider, Switch, SWITCH_PRESETS, scope } from '../ui'
import type { LiquidPhysicsParams, SwitchSize } from '../ui'

type SwitchConfig = {
  size: SwitchSize
  checked: boolean
  disabled: boolean
} & LiquidPhysicsParams

// Initial values come from the component itself.
const INITIAL: SwitchConfig = {
  size: 'xl',
  checked: false,
  disabled: false,
  ...SWITCH_PRESETS.magma,
}

const SIZES = [
  { value: 'sm', label: 'Small' },
  { value: 'md', label: 'Medium' },
  { value: 'lg', label: 'Large' },
  { value: 'xl', label: 'Extra large' },
] as const

export function SwitchDemo() {
  const [config, setConfig] = useState(INITIAL)
  const set = <K extends keyof SwitchConfig>(key: K) => (value: SwitchConfig[K]) =>
    setConfig((c) => ({ ...c, [key]: value }))

  return (
    <>
      <div className={scope.scope}>
        <Switch
          aria-label="Demo switch"
          onCheckedChange={set('checked')}
          {...config}
        />
      </div>

      <Inspector title="Switch" onReset={() => setConfig(INITIAL)}>
        <InspectorSection title="Appearance">
          <SegmentedControl label="Size" options={[...SIZES]} value={config.size} onChange={set('size')} />
          <ToggleControl label="Checked" checked={config.checked} onChange={set('checked')} />
          <ToggleControl label="Disabled" checked={config.disabled} onChange={set('disabled')} />
        </InspectorSection>
        <InspectorSection title="Motion">
          <Slider label="Amplitude" unit="px" min={0} max={48} step={1} value={config.amplitude} onValueChange={set('amplitude')} />
          <Slider label="Viscosity" min={0} max={1} step={0.01} value={config.viscosity} onValueChange={set('viscosity')} />
          <Slider label="Stiffness" min={30} max={500} step={5} value={config.stiffness} onValueChange={set('stiffness')} />
          <Slider label="Damping" min={3} max={50} step={1} value={config.damping} onValueChange={set('damping')} />
          <Slider label="Mass" min={0.1} max={3} step={0.1} value={config.mass} onValueChange={set('mass')} />
          <Slider label="VelocityRef" unit="px/s" min={100} max={1800} step={10} value={config.velocityRef} onValueChange={set('velocityRef')} />
          <Slider label="Adhesion" min={0} max={100} step={1} value={config.adhesion} onValueChange={set('adhesion')} />
          <Slider label="Impact" min={0} max={50} step={1} value={config.impact} onValueChange={set('impact')} />
          <Slider label="Tension" min={0} max={100} step={1} value={config.tension} onValueChange={set('tension')} />
          <Slider label="Asymmetry" min={0} max={100} step={1} value={config.asymmetry} onValueChange={set('asymmetry')} />
        </InspectorSection>
      </Inspector>
    </>
  )
}
