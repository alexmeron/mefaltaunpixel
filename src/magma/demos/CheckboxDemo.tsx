import { useLanguage } from '../../context/LanguageContext'
import { Checkbox, scope } from '../ui'
import { checkboxText } from '../checkbox/copy'

/** Gallery card 03: Motion checked, Sound and Haptics not, with the global defaults. */
export function CheckboxDemo() {
  const items = checkboxText(useLanguage().language).items
  return (
    <div className={scope.scope} style={{ display: 'flex', flexDirection: 'column', gap: 19 }}>
      {items.map((label, i) => <Checkbox key={label} label={label} defaultChecked={i === 0} />)}
    </div>
  )
}
