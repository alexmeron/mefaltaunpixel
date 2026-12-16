import { RotateCcw, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button, scope } from '../ui'
import styles from './Inspector.module.css'

export function InspectorHeader({ title, onReset, onClose }: { title: string; onReset: () => void; onClose?: () => void }) {
  return (
    <header className={styles.header}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.headerActions}>
        <Button size="sm" variant="ghost" startIcon={<RotateCcw />} onClick={onReset}>Reset</Button>
        {onClose && <Button size="sm" variant="ghost" iconOnly aria-label="Close inspector" onClick={onClose}><X /></Button>}
      </div>
    </header>
  )
}

export function InspectorSection({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      {title && <h4 className={styles.sectionTitle}>{title}</h4>}
      <div className={styles.sectionBody}>{children}</div>
    </section>
  )
}

export function InspectorRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.row}>
      <span className={styles.rowLabel}>{label}</span>
      <div className={styles.rowControl}>{children}</div>
    </div>
  )
}

/** The inspector as a regular panel in the page, for detail views. Same look as the floating one. */
export function InspectorPanel({ title, onReset, children }: { title: string; onReset: () => void; children: ReactNode }) {
  return (
    <aside className={`${scope.scope} ${styles.panel}`} aria-label={title}>
      <InspectorHeader title={title} onReset={onReset} />
      {children}
    </aside>
  )
}
