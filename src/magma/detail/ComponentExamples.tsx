import type { ReactNode } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { ComponentSection } from './ComponentSection'
import { getDetailCopy } from './copy'

/** Real uses of the component inside a working interface. */
export function ComponentExamples({ children }: { children: ReactNode }) {
  const { language } = useLanguage()
  return <ComponentSection title={getDetailCopy(language).inAction}>{children}</ComponentSection>
}
