import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { getDetailCopy } from './copy'
import { getNeighbors } from './neighbors'
import styles from './Detail.module.css'

interface Props { id: string; description: string }

/** Back link, "05 / 15", name, description and previous / next arrows. */
export function ComponentHeader({ id, description }: Props) {
  const { language, localize } = useLanguage()
  const t = getDetailCopy(language)
  const { current, previous, next, total } = getNeighbors(id)
  if (!current) return null
  const arrow = (target: typeof previous, label: string, icon: React.ReactNode) =>
    target ? (
      <Link to={localize(target.detail)} className={styles.arrow} aria-label={`${label}: ${target.name}`} title={`${target.index} ${target.name}`}>{icon}</Link>
    ) : (
      <span className={styles.arrow} aria-disabled="true">{icon}</span>
    )
  return (
    <header className={styles.head}>
      <div className={styles.headTop}>
        <Link to={localize('/projects/magma')} className={styles.back}><ArrowLeft size={14} />{t.back}</Link>
        <nav className={styles.arrows} aria-label={`${t.previous} / ${t.next}`}>
          {arrow(previous, t.previousArrow, <ArrowLeft size={16} />)}
          {arrow(next, t.nextArrow, <ArrowRight size={16} />)}
        </nav>
      </div>
      <p className={styles.eyebrow}>{current.index} / {String(total).padStart(2, '0')}</p>
      <h1 className={styles.title}>{current.name}</h1>
      <p className={styles.lede}>{description}</p>
    </header>
  )
}
