import { ChevronDown, RotateCcw } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { Button, scope } from '../ui'
import { getDetailCopy } from './copy'
import styles from './Detail.module.css'

/** An independent collapsible group, to keep the inspector's height under control. */
export function InspectorGroup({ title, defaultOpen = false, children }: { title: string; defaultOpen?: boolean; children: ReactNode }) {
  return (
    <details className={styles.group} open={defaultOpen}>
      <summary className={styles.groupTitle}>
        <span>{title}</span>
        <ChevronDown size={14} aria-hidden />
      </summary>
      <div className={styles.groupBody}>{children}</div>
    </details>
  )
}

/** The property panel: groups, then Reset. */
export function ComponentInspector({ title, onReset, children }: { title: string; onReset: () => void; children: ReactNode }) {
  const { language } = useLanguage()
  const t = getDetailCopy(language)
  return (
    <aside className={`${scope.scope} ${styles.inspector}`} aria-label={title}>
      <div className={styles.groups}>{children}</div>
      <footer className={styles.inspectorFoot}>
        <Button size="sm" variant="ghost" startIcon={<RotateCcw />} onClick={onReset}>{t.reset}</Button>
      </footer>
    </aside>
  )
}
