import { useLanguage } from '../../context/LanguageContext'
import { MagmaSelect, scope } from '../ui'
import { selectText } from '../select/copy'

/** Gallery card 06: the real Select, with the global defaults (Default, M, Soft, Graphite). */
export function SelectDemo() {
  const t = selectText(useLanguage().language)
  return (
    <div className={scope.scope} style={{ width: 'min(260px, 100%)' }}>
      <MagmaSelect label={t.colorLabel} placeholder={t.placeholder} searchPlaceholder={t.search} emptyLabel={t.empty} clearLabel={t.clear} menuMaxHeight={140} />
    </div>
  )
}
