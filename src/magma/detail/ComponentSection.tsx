import type { ReactNode } from 'react'
import styles from './Detail.module.css'

/** A titled section of a detail page. Variants and In action are both this. */
export function ComponentSection({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  const slug = title.toLowerCase().replace(/\s+/g, '-')
  return (
    <section className={styles.section} aria-labelledby={`sec-${slug}`}>
      <header className={styles.sectionHead}>
        <h2 id={`sec-${slug}`} className={styles.sectionTitle}>{title}</h2>
        {description && <p className={styles.sectionDesc}>{description}</p>}
      </header>
      {children}
    </section>
  )
}
