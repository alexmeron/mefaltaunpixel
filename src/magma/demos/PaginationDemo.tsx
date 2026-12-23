import { useLanguage } from '../../context/LanguageContext'
import { MagmaPagination, scope } from '../ui'
import { paginationText } from '../pagination/copy'

/** Gallery card 21: the complete variant in liquid motion, with the global defaults (24 pages, starting on 2). */
export function PaginationDemo() {
  const t = paginationText(useLanguage().language)
  return (
    <div className={scope.scope} style={{ width: '100%' }}>
      <MagmaPagination labels={t.labels} summary={t.summary} />
    </div>
  )
}
