import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { Button, scope } from '../ui'
import { progressText } from './copy'
import { DownloadPanel } from './DownloadPanel'
import { useDownload } from './useDownload'
import styles from './ProgressDetail.module.css'

/** In action: a file download that runs by itself, and a profile setup whose bar follows the steps completed. */
export function ProgressExamples() {
  const { language } = useLanguage()
  const t = progressText(language)
  const dl = useDownload()
  const [step, setStep] = useState(1)
  const total = t.example.steps.length
  const value = (step / total) * 100

  return (
    <div className={`${scope.scope} ${styles.examples}`}>
      <div className={styles.panel}>
        <h4 className={styles.panelTitle}>{t.example.download}</h4>
        <div className={styles.content}>
          <DownloadPanel title={`${t.example.downloadFile}`} doneTitle={t.complete} label={t.label} value={dl.value} />
          <div><Button variant="secondary" size="sm" disabled={dl.running} onClick={dl.run}>{dl.value >= 100 ? t.example.again : t.example.start}</Button></div>
        </div>
      </div>
      <div className={styles.panel}>
        <h4 className={styles.panelTitle}>{t.example.setup}</h4>
        <div className={styles.content}>
          <DownloadPanel title={t.example.pending(step, total)} doneTitle={t.example.done} label={t.example.setup} value={value} />
          <ul className={styles.steps}>{t.example.steps.map((s, i) => <li key={s} data-done={i < step ? '' : undefined}>{s}</li>)}</ul>
          <div>
            <Button variant="secondary" size="sm" onClick={() => setStep((n) => (n >= total ? 1 : n + 1))}>{step >= total ? t.example.restart : t.example.next}</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
