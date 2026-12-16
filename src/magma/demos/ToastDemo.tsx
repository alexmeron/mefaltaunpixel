import { useLanguage } from '../../context/LanguageContext'
import { Button, MagmaToastProvider, scope, useMagmaToast } from '../ui'
import { toastText } from '../toast/copy'

function Show({ label, title, description }: { label: string; title: string; description: string }) {
  const { show } = useMagmaToast()
  return <Button variant="primary" onClick={() => show({ title, description })}>{label}</Button>
}

/** Gallery card 14: Show toast, with the global defaults (Success, tinted, Undo, loader, 6.5 s). */
export function ToastDemo() {
  const t = toastText(useLanguage().language)
  const [title, description] = t.messages.success
  return (
    <div className={scope.scope}>
      <MagmaToastProvider undoLabel={t.undo} closeLabel={t.close} viewportLabel={t.region} undoneTitle={t.undoneTitle} undoneDescription={t.undoneDesc}>
        <Show label={t.show} title={title} description={description} />
      </MagmaToastProvider>
    </div>
  )
}
