import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { stripLanguage } from '../i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useSoulOverlay } from '../context/SoulOverlayContext';
import { useSoulPlaceholder } from '../hooks/useSoulPlaceholder';
import soulPromptStyles from '../styles/soulPrompt.module.css';
import styles from './FloatingSoulBar.module.css';

export const FloatingSoulBar = () => {
  const location = useLocation();
  const { isOpen, openOverlay } = useSoulOverlay();
  const [query, setQuery] = useState('');
  const pagePath = stripLanguage(location.pathname);
  const placeholder = useSoulPlaceholder(query);

  // On the home the hero already has its own prompt: the floating bar only appears once it scrolls out of view.
  const isHome = pagePath === '/';
  const [heroPromptGone, setHeroPromptGone] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const check = () => {
      const el = document.querySelector('[data-hero-soul-prompt]');
      setHeroPromptGone(!el || el.getBoundingClientRect().bottom < 0);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [isHome]);

  // Always pinned to the bottom, except while the drawer is open, on Magma (its own layout) or on project case studies
  const isVisible = !isOpen && (!isHome || heroPromptGone) && !pagePath.startsWith('/projects/magma') && !pagePath.startsWith('/project/');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    openOverlay(query.trim());
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={soulPromptStyles['hero-floating-input-bar']}
          data-floating-soul-bar
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <form className={`${soulPromptStyles['hero-prompt-container']} ${styles['soul-prompt-container']}`} onSubmit={handleSubmit}>
            <input
              type="text"
              className={soulPromptStyles['hero-prompt-input']}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              aria-label="Ask about Álex"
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
        </motion.div>
      )}
    </AnimatePresence>
  );
};
