import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from './copy'
import { getNeighbors } from './neighbors'
import styles from './Detail.module.css'

/** Previous / next component, built from the registry. */
export function ComponentNavigation({ id }: { id: string }) {
  const { language, localize } = useLanguage()
  const t = getDetailCopy(language)
  const { previous, next } = getNeighbors(id)
  return (
    <nav className={styles.pager} aria-label={`${t.previous} / ${t.next}`}>
      {previous ? (
        <Link to={localize(previous.detail)} className={styles.pagerLink} rel="prev">
          <ArrowLeft size={20} aria-hidden />
          <span><small>{t.previous}</small><strong>{previous.index} {previous.name}</strong></span>
        </Link>
      ) : <span />}
      {next ? (
        <Link to={localize(next.detail)} className={`${styles.pagerLink} ${styles.pagerNext}`} rel="next">
          <span><small>{t.next}</small><strong>{next.index} {next.name}</strong></span>
          <ArrowRight size={20} aria-hidden />
        </Link>
      ) : <span />}
    </nav>
  )
}
