import { useLanguage } from '../../context/LanguageContext'
import { MagmaRating, scope } from '../ui'
import { ratingText } from '../rating/copy'

/** Gallery card 19: the five stars alone, with the global defaults (Liquid, 3.5, half stars, M, foreground). */
export function RatingDemo() {
  const t = ratingText(useLanguage().language)
  return (
    <div className={scope.scope} style={{ width: '100%', display: 'grid', justifyItems: 'center' }}>
      <MagmaRating label={t.name} />
    </div>
  )
}
