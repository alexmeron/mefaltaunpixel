import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { LANGUAGE_CHOICE_KEY, useLanguage, type Language } from '../context/LanguageContext';
import { useSoulOverlay } from '../context/SoulOverlayContext';
import styles from './LanguageSuggestion.module.css';

const DISMISSED_KEY = 'mefaltaunpixel_lang_suggestion_dismissed';
const DISMISS_MS = 90 * 24 * 60 * 60 * 1000;

// Written in the language being offered
const COPY = {
  es: { label: 'Sugerencia de idioma', question: '¿Prefieres ver esta página en español?', action: 'Cambiar a español', close: 'Descartar sugerencia' },
  en: { label: 'Language suggestion', question: 'Would you prefer to view this page in English?', action: 'Switch to English', close: 'Dismiss suggestion' },
};

const getSuggestion = (current: Language): Language | null => {
  const preferred = (navigator.languages?.[0] || navigator.language || '').toLowerCase().split('-')[0];
  if ((preferred !== 'es' && preferred !== 'en') || preferred === current) return null;
  try {
    if (localStorage.getItem(LANGUAGE_CHOICE_KEY)) return null;
    if (Date.now() - Number(localStorage.getItem(DISMISSED_KEY)) < DISMISS_MS) return null;
  } catch {
    return null; // Without storage a dismissal could not be remembered
  }
  return preferred;
};

export const LanguageSuggestion = () => {
  const { language, setLanguage } = useLanguage();
  const { isOpen: isChatOpen } = useSoulOverlay();
  const reduceMotion = useReducedMotion();
  const [suggestion, setSuggestion] = useState<Language | null>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSuggestion(getSuggestion(language));
  }, [language]);

  const dismiss = useCallback(() => {
    try {
      localStorage.setItem(DISMISSED_KEY, String(Date.now()));
    } catch {
      // Nothing to persist
    }
    setSuggestion(null);
  }, []);

  const visible = suggestion !== null && !isChatOpen;

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const banner = bannerRef.current;
      if (event.key !== 'Escape' || !banner) return;
      // Leave Escape alone while a lightbox or menu covers the banner
      const { left, top, width, height } = banner.getBoundingClientRect();
      if (banner.contains(document.elementFromPoint(left + width / 2, top + height / 2))) dismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, dismiss]);

  const offset = reduceMotion ? 0 : 16;

  return (
    // The live region stays mounted so screen readers announce the banner when it appears
    <div className={styles.dock} aria-live="polite">
      <AnimatePresence>
        {visible && (
          <motion.div
            ref={bannerRef}
            className={styles.banner}
            role="region"
            aria-label={COPY[suggestion].label}
            lang={suggestion}
            initial={{ opacity: 0, y: offset }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.8, duration: reduceMotion ? 0 : 0.3 } }}
            exit={{ opacity: 0, y: offset, transition: { duration: reduceMotion ? 0 : 0.2 } }}
          >
            <p className={styles.question}>{COPY[suggestion].question}</p>
            <button type="button" className={styles.action} onClick={() => setLanguage(suggestion)}>
              {COPY[suggestion].action}
            </button>
            <button type="button" className={styles.close} onClick={dismiss} aria-label={COPY[suggestion].close}>
              <X size={18} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
