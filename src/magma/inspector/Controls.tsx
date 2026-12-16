import { Button, Select, Switch } from '../ui'
import { InspectorRow } from './InspectorParts'
import styles from './Inspector.module.css'

interface Option<T extends string> { value: T; label: string }

/** Compact single-choice control built from Magma buttons. */
export function SegmentedControl<T extends string>({
  label, options, value, onChange,
}: { label: string; options: Option<T>[]; value: T; onChange: (value: T) => void }) {
  return (
    <InspectorRow label={label}>
      <div className={styles.segmented} role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <Button
            key={o.value}
            size="sm"
            variant={o.value === value ? 'secondary' : 'ghost'}
            role="radio"
            aria-checked={o.value === value}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </Button>
        ))}
      </div>
    </InspectorRow>
  )
}

export function ToggleControl({
  label, checked, onChange, disabled,
}: { label: string; checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean }) {
  return (
    <InspectorRow label={label}>
      <Switch size="lg" aria-label={label} checked={checked} disabled={disabled} onCheckedChange={onChange} />
    </InspectorRow>
  )
}

/** Inspector row around the Magma Select. */
export function SelectControl<T extends string>({
  label, options, value, onChange, customLabel, compact,
}: { label: string; options: Option<T>[]; value: T; onChange: (value: T) => void; customLabel?: string; compact?: boolean }) {
  return (
    <InspectorRow label={label}>
      <Select label={label} options={options} value={value} onChange={onChange} placeholder={customLabel} compact={compact} />
    </InspectorRow>
  )
}
