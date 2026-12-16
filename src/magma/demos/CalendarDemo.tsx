import { useLanguage } from '../../context/LanguageContext'
import { MagmaCalendar, scope } from '../ui'
import { calendarText } from '../calendar/copy'

/** Gallery card 09: the calendar with the global defaults (Date Range, every behaviour on, tension 65%, viscosity 42%). */
export function CalendarDemo() {
  const t = calendarText(useLanguage().language)
  return (
    <div className={scope.scope} style={{ width: '100%', display: 'grid', placeItems: 'center' }}>
      <MagmaCalendar flat locale={t.locale} labels={t.labels} />
    </div>
  )
}
