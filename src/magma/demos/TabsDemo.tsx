import { useState } from 'react'
import { Inspector, InspectorSection, SegmentedControl, ToggleControl } from '../inspector'
import { Slider, Tabs, TABS_PRESETS, scope } from '../ui'
import type { TabsParams, TabsVariant } from '../ui'

const VARIANTS = [
  { value: 'pill', label: 'Pill' },
  { value: 'segmented', label: 'Segmented' },
  { value: 'underline', label: 'Underline' },
] as const
const ITEMS = ['Overview', 'Activity', 'Settings', 'More'].map((label, i) => ({ value: String(i), label }))

export function TabsDemo() {
  const [variant, setVariant] = useState<TabsVariant>('pill')
  const [accent, setAccent] = useState(false)
  const [motion, setMotion] = useState<TabsParams>({ ...TABS_PRESETS.pill.magma })
  const set = (key: keyof TabsParams) => (v: number) => setMotion((m) => ({ ...m, [key]: v }))
  const wave = variant === 'underline'

  return (
    <>
      <div className={scope.scope} style={{ maxWidth: '100%' }}>
        <Tabs aria-label="Demo tabs" variant={variant} accent={accent} items={ITEMS} defaultValue="0" {...motion} />
      </div>

      <Inspector title="Tabs" onReset={() => { setVariant('pill'); setAccent(false); setMotion({ ...TABS_PRESETS.pill.magma }) }}>
        <InspectorSection title="Appearance">
          <SegmentedControl label="Variant" options={[...VARIANTS]} value={variant} onChange={(v) => { setVariant(v); setMotion({ ...TABS_PRESETS[v].magma }) }} />
          <ToggleControl label="Accent" checked={accent} onChange={setAccent} />
        </InspectorSection>
        <InspectorSection title="Motion">
          <Slider label="Duration" unit="ms" min={180} max={850} step={10} value={motion.duration} onValueChange={set('duration')} />
          <Slider label="Adhesion" unit="%" min={0} max={100} step={1} value={motion.adhesion} onValueChange={set('adhesion')} />
          <Slider label="Residue" unit="%" min={0} max={100} step={1} value={motion.residue} onValueChange={set('residue')} />
          <Slider label="Release" unit="%" min={0} max={100} step={1} value={motion.release} onValueChange={set('release')} />
          {!wave && <Slider label="Neck" unit="%" min={5} max={100} step={1} value={motion.neck} onValueChange={set('neck')} />}
          <Slider label="Elasticity" unit="%" min={0} max={100} step={1} value={motion.elasticity} onValueChange={set('elasticity')} />
          {wave && <Slider label="Amplitude" unit="px" min={0} max={10} step={0.25} value={motion.amplitude} onValueChange={set('amplitude')} />}
          {wave && <Slider label="Frequency" min={0.2} max={2.5} step={0.1} value={motion.frequency} onValueChange={set('frequency')} />}
          {wave && <Slider label="Decay" min={0.1} max={1} step={0.05} value={motion.decay} onValueChange={set('decay')} />}
        </InspectorSection>
      </Inspector>
    </>
  )
}
