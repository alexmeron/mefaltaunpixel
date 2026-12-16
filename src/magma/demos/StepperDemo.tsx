import { useLanguage } from '../../context/LanguageContext'
import { MagmaStepper, scope } from '../ui'
import { stepperText } from '../stepper/copy'

/** Gallery card 17: the "Guests" stepper, with the global defaults (value 2, 0 to 99, 400 ms hold, drag to count). */
export function StepperDemo() {
  const t = stepperText(useLanguage().language)
  return (
    <div className={scope.scope} style={{ display: "grid", justifyItems: "center" }}>
      <MagmaStepper label={t.name} decrementLabel={t.remove} incrementLabel={t.add} />
    </div>
  )
}
