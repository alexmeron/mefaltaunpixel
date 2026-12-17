import { useEffect, useRef } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { Button, FileUpload, MagmaDialog, scope } from '../ui'
import type { FileUploadHandle } from '../ui'
import { SAMPLE_FILES, fileUploadText } from './copy'
import styles from './FileUpload.module.css'

type Labels = ReturnType<typeof fileUploadText>['labels']

/** In the demo the files arrive one after another: the first one fails, the other two finish. */
function Uploader({ demo, labels }: { demo: boolean; labels: Labels }) {
  const api = useRef<FileUploadHandle>(null)
  useEffect(() => {
    if (!demo) return
    const [a, b, c] = [SAMPLE_FILES[0], SAMPLE_FILES[3], SAMPLE_FILES[2]]
    const ids = [[c, 700, true], [a, 1500, false], [b, 2300, false]].map(([file, at, fail]) => window.setTimeout(() => api.current?.addQuiet(file as typeof a, fail as boolean), at as number))
    return () => ids.forEach(window.clearTimeout)
  }, [demo])
  return <FileUpload ref={api} labels={labels} expanded />
}

/** The real Magma Dialog with a clean uploader inside. The dialog unmounts its content on close, so reopening starts again. */
export function UploadDialog({ demo = false }: { demo?: boolean }) {
  const t = fileUploadText(useLanguage().language)
  return (
    <div className={scope.scope}>
      <MagmaDialog
        className={styles.dialog}
        trigger={<Button variant="primary">{t.dialog.open}</Button>}
        title={t.dialog.title} description={t.dialog.description} closeLabel={t.dialog.close}
      >
        <Uploader demo={demo} labels={t.labels} />
      </MagmaDialog>
    </div>
  )
}
