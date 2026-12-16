import { useLanguage } from '../../context/LanguageContext'
import { MagmaInput, scope } from '../ui'
import { inputText } from '../input/copy'

/** Gallery card 02: the Email address example, with the global defaults (M, label and description, clear button). */
export function InputDemo() {
  const t = inputText(useLanguage().language)
  return (
    <div className={scope.scope} style={{ width: 'min(300px, 100%)' }}>
      <MagmaInput label={t.label} description={t.hint} placeholder={t.placeholder} clearLabel={t.clear} />
    </div>
  )
}
