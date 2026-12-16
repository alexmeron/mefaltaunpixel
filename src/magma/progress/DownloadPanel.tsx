import type { ReactNode } from 'react'
import { MagmaProgress } from '../ui'
import type { MagmaProgressProps } from '../ui'
import styles from './ProgressDetail.module.css'

interface Props extends Omit<MagmaProgressProps, 'label'> {
  /** Title and, once the bar is full, the title of the finished state. */
  title: string
  doneTitle: string
  label: string
  children?: ReactNode
}

/** A progress bar with its status line and percentage; shared by the gallery card, the playground and the examples. */
export function DownloadPanel({ title, doneTitle, label, children, ...progress }: Props) {
  const value = Math.floor((progress.value ?? 0) + 0.00001)
  return (
    <div>
      <div className={styles.head}><strong>{value >= 100 ? doneTitle : title}</strong><span aria-hidden>{value}%</span></div>
      <MagmaProgress {...progress} label={label} />
      {children}
    </div>
  )
}
