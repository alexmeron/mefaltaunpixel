import { Tabs } from '@base-ui/react/tabs'
import type { ReactNode } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { scope } from '../ui'
import { ComponentSection } from './ComponentSection'
import { getDetailCopy } from './copy'
import styles from './Detail.module.css'

export interface VariantItem { name: string; node: ReactNode }

/** One variant at a time, in tabs. Every panel stays mounted, so each variant keeps its own state. */
export function ComponentVariants({ items, title }: { items: VariantItem[]; title?: string }) {
  const { language } = useLanguage()
  if (!items.length) return null
  return (
    <ComponentSection title={title ?? getDetailCopy(language).variants}>
      <Tabs.Root defaultValue={items[0].name} className={`${scope.scope} ${styles.variantTabs}`}>
        <Tabs.List className={styles.variantList} aria-label={getDetailCopy(language).variants}>
          {items.map((v) => <Tabs.Tab key={v.name} value={v.name} className={styles.variantTab}>{v.name}</Tabs.Tab>)}
          <Tabs.Indicator className={styles.variantIndicator} />
        </Tabs.List>
        {items.map((v) => (
          <Tabs.Panel key={v.name} value={v.name} keepMounted className={styles.variantPanel}>{v.node}</Tabs.Panel>
        ))}
      </Tabs.Root>
    </ComponentSection>
  )
}
