import { useLanguage } from '../../context/LanguageContext'
import { LiquidButton, scope } from '../ui'
import { buttonText } from '../button/copy'

/** Gallery card 01: Liquid Flood, with the global defaults (semantic feedback, auto reset, percentage, no accent). */
export function ButtonDemo() {
  const t = buttonText(useLanguage().language)
  return (
    <div className={scope.scope}>
      <LiquidButton labels={t.labels.flood} />
    </div>
  )
}
