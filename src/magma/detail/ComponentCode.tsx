import { Check, ChevronsDownUp, ChevronsUpDown, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { Button, scope } from '../ui'
import { getDetailCopy } from './copy'
import { highlight } from './highlight'
import styles from './Detail.module.css'

/** Generated code, highlighted, copyable and collapsible. Sits right under the playground. */
export function ComponentCode({ code }: { code: string }) {
  const { language } = useLanguage()
  const t = getDetailCopy(language)
  const [copied, setCopied] = useState(false)
  const [open, setOpen] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = () => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1600)
    })
  }
  return (
    <section className={`${scope.scope} ${styles.code}`} aria-label={t.code}>
      <div className={styles.codeHead}>
        <span className={styles.lang}>{t.language}</span>
        <div className={styles.codeActions}>
          <Button size="sm" variant="ghost" startIcon={open ? <ChevronsDownUp /> : <ChevronsUpDown />} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? t.collapse : t.expand}
          </Button>
          <Button size="sm" variant="ghost" startIcon={copied ? <Check /> : <Copy />} onClick={copy}>{copied ? t.copied : t.copyCode}</Button>
        </div>
      </div>
      <pre className={styles.pre} data-open={open || undefined} tabIndex={0}><code>{highlight(code)}</code></pre>
      <span className={styles.srOnly} role="status">{copied ? t.copied : ''}</span>
    </section>
  )
}
