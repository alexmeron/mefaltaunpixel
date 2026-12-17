import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSoulOverlay } from '../context/SoulOverlayContext';
import { useSoulPlaceholder } from '../hooks/useSoulPlaceholder';
import { useLanguage } from '../context/LanguageContext';
import styles from './Hero.module.css';
import homeHeroStyles from '../styles/homeHero.module.css';
import soulPromptStyles from '../styles/soulPrompt.module.css';

export const Hero = () => {
  const { t, language, localize } = useLanguage();
  const { openOverlay } = useSoulOverlay();
  const [query, setQuery] = useState('');
  const placeholder = useSoulPlaceholder(query);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    openOverlay(query.trim());
    setQuery('');
  };

  const renderHeroTitle = () => {
    const title = t('hero_title');
    const hIndex = title.indexOf('H');
    if (hIndex === -1) return title;
    const before = title.slice(0, hIndex);
    const after = title.slice(hIndex + 1);
    return (
      <>
        {before}
        <span className={styles['hero-h-wrapper']}>
          H
          <img
            src="/soul-mascot-purple.webp"
            alt={'Soul Companion'}
            className={styles['hero-mascot-sitting']}
            width="44"
            height="44"
            loading="eager"
            decoding="async"
          />
        </span>
        {after}
      </>
    );
  };

  return (
    <section className={homeHeroStyles['hero-section']}>
      <div className={`${soulPromptStyles['hero-card']} ${styles['hero-card-plain']}`}>
        <span className={styles['hero-title']}>{renderHeroTitle()}</span>
        <h1 className={styles['hero-subtitle']}>{t('hero_subtitle')}</h1>
        <form data-hero-soul-prompt className={`${soulPromptStyles['hero-prompt-container']} ${styles['hero-soul-prompt']}`} onSubmit={handleSubmit}>
          <input
            type="text"
            className={soulPromptStyles['hero-prompt-input']}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label={language === 'es' ? 'Pregunta a Soul sobre Álex' : 'Ask Soul about Álex'}
          />
          <div className={soulPromptStyles['hero-prompt-actions']}>
            <button
              type="submit"
              className={soulPromptStyles['prompt-submit-btn']}
              disabled={!query.trim()}
              title="Send"
              aria-label="Submit prompt"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </form>
        <Link to={localize('/projects/magma')} className={styles['hero-magma-pill']}>
          <span className={styles['hero-magma-pill-badge']}>{language === 'es' ? 'Nuevo' : 'New'}</span>
          Magma Motion Design System
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
};
