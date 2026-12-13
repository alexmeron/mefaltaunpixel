import React, { useState, useEffect } from 'react';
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
  const isHomePage = pagePath === '/';
  const isAboutPage = pagePath.startsWith('/about');
  const [isScrolled, setIsScrolled] = useState(false);
  const placeholder = useSoulPlaceholder(query);

  useEffect(() => {
    const handleScroll = () => {
      if (isHomePage) {
        const targetEl = document.querySelector(`.${soulPromptStyles['hero-card']}`);
        if (targetEl) {
          const rect = targetEl.getBoundingClientRect();
          if (rect.bottom < 80 || window.scrollY > 300) {
            setIsScrolled(true);
          } else if (window.scrollY < 120) {
            setIsScrolled(false);
          }
          return;
        }
      }
      // On other pages (Projects, Resources, Articles, etc.): visible once scrolled
      setIsScrolled(window.scrollY > 220);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  // Determine visibility:
  // - On About: always visible
  // - On other pages: visible whenever scrolled
  // - When overlay drawer is open: hidden
  const isVisible = !isOpen && (isAboutPage || isScrolled);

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
