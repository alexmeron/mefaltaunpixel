import type { ReactNode } from 'react'
import { scope } from '../ui'
import styles from './Detail.module.css'

interface Props {
  label: string
  /** Icon-only actions, top right of the canvas. */
  actions?: ReactNode
  /** The live component. */
  children: ReactNode
  /** Below the component: metrics and the like. */
  footer?: ReactNode
  inspector: ReactNode
}

/** Canvas (65%) and inspector (35%). The canvas stays in view while the properties change. */
export function ComponentPlayground({ label, actions, children, footer, inspector }: Props) {
  return (
    <div className={styles.playground}>
      <section className={`${scope.scope} ${styles.canvas}`} aria-label={label}>
        {actions && <div className={styles.corner}>{actions}</div>}
        <div className={styles.stage}>{children}</div>
        {footer}
      </section>
      {inspector}
    </div>
  )
}
