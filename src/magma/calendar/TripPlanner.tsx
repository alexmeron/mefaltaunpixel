import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { Button, MagmaCalendar, scope } from '../ui'
import type { CalendarValue } from '../ui'
import { calendarText, nightsBetween } from './copy'
import styles from './CalendarDetail.module.css'

/** In action: a booking panel that reads the calendar's range. */
export function TripPlanner() {
  const { language } = useLanguage()
  const t = calendarText(language)
  const [value, setValue] = useState<CalendarValue | null>(null)
  const ready = value?.start != null && value.end != null && value.end > value.start
  const day = (d: number) => new Intl.DateTimeFormat(t.locale, { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(d))

  return (
    <div className={`${scope.scope} ${styles.trip}`}>
      <MagmaCalendar flat mode="range" locale={t.locale} labels={t.labels} defaultValue={{ start: null, end: null }} onChange={setValue} />
      <div className={styles.tripInfo}>
        <h4 className={styles.tripTitle}>{t.example.title}</h4>
        <p className={styles.tripRange} aria-live="polite">{ready ? t.example.range(day(value.start!), day(value.end!)) : t.example.empty}</p>
        <p className={styles.tripNights}>{ready ? t.example.nights(nightsBetween(value.start!, value.end!)) : ' '}</p>
        <Button className={styles.tripAction} variant="primary" disabled={!ready}>{t.example.book}</Button>
      </div>
    </div>
  )
}
