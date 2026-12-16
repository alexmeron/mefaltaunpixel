import { useLanguage } from '../../context/LanguageContext'
import { MagmaSpinner, scope } from '../ui'
import { spinnerText } from '../spinner/copy'

/** Gallery card: the spinner with the global defaults (Liquid Infinity, 1×), at XL so it reads on the card. */
export function SpinnerDemo() {
  const t = spinnerText(useLanguage().language)
  return <div className={scope.scope} style={{ display: 'grid', placeItems: 'center' }}><MagmaSpinner size="xl" label={t.loading} /></div>
}
