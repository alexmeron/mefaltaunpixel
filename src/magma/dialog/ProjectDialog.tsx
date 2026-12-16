import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { Button, MagmaDialog, MagmaInput, MagmaToastProvider, scope, useMagmaToast } from '../ui'
import type { MagmaDialogProps } from '../ui'
import { toastText } from '../toast/copy'
import { dialogText } from './copy'
import styles from './DialogDetail.module.css'

type Effects = Pick<MagmaDialogProps, 'variant' | 'stagger' | 'elastic' | 'backdropMotion' | 'morph'>

function ProjectDialogContent({ onSaved, ...effects }: Effects & { onSaved?: (message: string) => void }) {
  const t = dialogText(useLanguage().language)
  const { show } = useMagmaToast()
  const [saved, setSaved] = useState<string>(t.nameValue)
  const [draft, setDraft] = useState(saved)
  return (
    <div className={scope.scope}>
      <MagmaDialog
        {...effects}
        trigger={<Button variant="primary" onClick={() => setDraft(saved)}>{t.open}</Button>}
        title={t.title} description={t.description} closeLabel={t.closeLabel}
        footer={({ close }) => (
          <>
            <Button variant="secondary" onClick={close}>{t.cancel}</Button>
            <Button variant="primary" onClick={() => { setSaved(draft); onSaved?.(t.saved); show({ title: t.saved, description: t.savedDescription }); close() }}>{t.save}</Button>
          </>
        )}
      >
        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <MagmaInput label={t.nameLabel} value={draft} onValueChange={setDraft} clearable={false} />
        </form>
      </MagmaDialog>
    </div>
  )
}

/** The reference example: an "Edit project" dialog with one field. Saving remembers the name and shows a toast. */
export function ProjectDialog(props: Effects & { onSaved?: (message: string) => void }) {
  const toast = toastText(useLanguage().language)
  return (
    <MagmaToastProvider undoLabel={toast.undo} closeLabel={toast.close} viewportLabel={toast.region} undoneTitle={toast.undoneTitle} undoneDescription={toast.undoneDesc}>
      <ProjectDialogContent {...props} />
    </MagmaToastProvider>
  )
}
