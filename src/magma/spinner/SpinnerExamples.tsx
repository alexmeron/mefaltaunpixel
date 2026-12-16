import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { Button, MagmaSpinner, scope } from '../ui'
import { spinnerText } from './copy'
import styles from './SpinnerDetail.module.css'

/** A promise-like wait that is cancelled with the component. */
function useDelay(ms: number) {
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  return (done: () => void) => { window.clearTimeout(timer.current); timer.current = window.setTimeout(done, ms) }
}

/** In action: the spinner inside a button that is working, and standing in for content that is still loading. */
export function SpinnerExamples() {
  const { language } = useLanguage()
  const t = spinnerText(language)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const later = useDelay(2200)

  return (
    <div className={`${scope.scope} ${styles.examples}`}>
      <div className={styles.panel}>
        <h4 className={styles.panelTitle}>{t.example.button}</h4>
        <div className={styles.content}>
          <Button
            variant="primary" disabled={saving} aria-busy={saving}
            startIcon={saving ? <MagmaSpinner size="sm" /> : undefined}
            onClick={() => { setSaving(true); later(() => setSaving(false)) }}
          >{saving ? t.example.buttonBusy : t.example.button}</Button>
        </div>
      </div>
      <div className={styles.panel}>
        <h4 className={styles.panelTitle}>{t.example.card}</h4>
        <div className={styles.content} data-loading={loading ? '' : undefined} aria-live="polite">
          {loading ? <><MagmaSpinner size="lg" variant="circular" label={t.loading} /><span>{t.example.cardBusy}</span></>
            : loaded ? <div><h5>{t.example.cardTitle}</h5><p>{t.example.cardBody}</p></div>
              : <Button variant="secondary" onClick={() => { setLoading(true); later(() => { setLoading(false); setLoaded(true) }) }}>{t.example.cardAction}</Button>}
        </div>
      </div>
    </div>
  )
}
