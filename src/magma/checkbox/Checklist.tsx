import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { Button, Checkbox, scope } from '../ui'
import { checkboxText } from './copy'
import styles from './Checkbox.module.css'

const INITIAL = [true, true, false, false, false, false]

/** Launch checklist: six tasks, a master checkbox that follows them, progress and a counter. */
export function Checklist() {
  const t = checkboxText(useLanguage().language).list
  const [done, setDone] = useState(INITIAL)
  const n = done.filter(Boolean).length
  const toggle = (i: number, v: boolean) => setDone((d) => d.map((x, j) => (j === i ? v : x)))

  return (
    <section className={`${scope.scope} ${styles.card}`}>
      <div className={styles.between}>
        <h4 className={styles.title}>{t.title}</h4>
        <span className={styles.counter} aria-live="polite">{t.done(n)}</span>
      </div>
      <div className={styles.progress} role="progressbar" aria-label={t.progress} aria-valuemin={0} aria-valuemax={6} aria-valuenow={n}>
        <div className={styles.bar} style={{ width: `${(n / 6) * 100}%` }} />
      </div>
      <div className={`${styles.between} ${styles.master}`}>
        <Checkbox label={t.all} checked={n === 6 ? true : n ? 'mixed' : false} onCheckedChange={(v) => setDone(done.map(() => v))} />
        <Button size="sm" variant="ghost" startIcon={<RotateCcw />} onClick={() => setDone(INITIAL)}>{t.reset}</Button>
      </div>
      <ul className={styles.tasks}>
        {t.tasks.map(([label, tag], i) => (
          <li key={label} className={`${styles.task} ${done[i] ? styles.done : ''}`}>
            <Checkbox label={label} checked={done[i]} onCheckedChange={(v) => toggle(i, v)} className={styles.taskBox} />
            <span className={styles.tag}>{tag}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
