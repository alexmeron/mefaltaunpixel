import { useState } from 'react'
import { InspectorRow } from '../inspector'
import styles from './SliderDetail.module.css'

/** Text field that commits on Enter or blur. */
export function TextField({ label, value, onChange, narrow }: { label: string; value: string; onChange: (v: string) => void; narrow?: boolean }) {
  return (
    <InspectorRow label={label}>
      <input className={`${styles.field} ${narrow ? styles.fieldNarrow : styles.fieldWide}`} aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} />
    </InspectorRow>
  )
}

/** Number field: keeps the draft text while typing and only commits finite numbers. */
export function NumberField({ label, value, onChange, step }: { label: string; value: number; onChange: (v: number) => void; step?: number }) {
  // The draft only exists while the field is being edited; otherwise it shows the real value.
  const [draft, setDraft] = useState<string | null>(null)
  const commit = () => {
    if (draft === null) return
    const n = Number(draft.replace(',', '.'))
    if (draft.trim() !== '' && Number.isFinite(n)) onChange(n)
    setDraft(null)
  }
  return (
    <InspectorRow label={label}>
      <input
        className={`${styles.field} ${styles.fieldNarrow}`}
        aria-label={label}
        inputMode="decimal"
        step={step}
        value={draft ?? String(value)}
        onFocus={() => setDraft(String(value))}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && commit()}
      />
    </InspectorRow>
  )
}
