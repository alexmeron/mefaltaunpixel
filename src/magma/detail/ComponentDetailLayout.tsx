import type { ReactNode } from 'react'
import { SEO } from '../../components/SEO'
import { MagmaShell } from '../MagmaShell'
import { ComponentHeader } from './ComponentHeader'
import { ComponentNavigation } from './ComponentNavigation'
import styles from './Detail.module.css'

interface Props {
  id: string
  description: string
  seoTitle: string
  seoDescription: string
  /** Each slot is optional: a component that has no variants simply leaves it out. */
  playground?: ReactNode
  code?: ReactNode
  variants?: ReactNode
  examples?: ReactNode
}

/** One continuous page: header, playground, code, variants, examples, previous / next. */
export function ComponentDetailLayout({ id, description, seoTitle, seoDescription, playground, code, variants, examples }: Props) {
  return (
    <MagmaShell>
      <SEO title={seoTitle} description={seoDescription} />
      <main className={styles.page}>
        <ComponentHeader id={id} description={description} />
        {playground}
        {code}
        {variants}
        {examples}
        <ComponentNavigation id={id} />
      </main>
    </MagmaShell>
  )
}
