import { useLanguage } from '../../context/LanguageContext'
import { animatedIconsText } from '../animated-icons/copy'
import { AnimatedIconShowcase, scope } from '../ui'

/** Gallery card 17: the icons play themselves, one after another. */
export function AnimatedIconsDemo() {
  const t = animatedIconsText(useLanguage().language)
  return <div className={scope.scope} style={{ display: 'grid', width: '100%', height: '100%' }}><AnimatedIconShowcase labels={t.showcase} /></div>
}
