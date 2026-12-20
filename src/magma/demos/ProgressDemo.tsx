import { useEffect } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { scope } from '../ui'
import { progressText } from '../progress/copy'
import { DownloadPanel } from '../progress/DownloadPanel'
import { useDownload } from '../progress/useDownload'

/** Gallery card: the download simulation with the global defaults, running by itself (4 s, the green wave, a rest, again). Still under reduced motion. */
export function ProgressDemo({ once = false }: { once?: boolean }) {
  const t = progressText(useLanguage().language)
  const { value, run, reset } = useDownload()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id = 0
    const lap = () => { reset(); id = window.setTimeout(() => { run(); if (!once) id = window.setTimeout(lap, 6200) }, 600) }
    id = window.setTimeout(lap, 700)
    return () => window.clearTimeout(id)
  }, [run, reset, once])
  return (
    <div className={scope.scope} style={{ width: 'min(288px, 100%)' }}>
      <DownloadPanel title={t.downloading} doneTitle={t.complete} label={t.label} value={value} />
    </div>
  )
}
