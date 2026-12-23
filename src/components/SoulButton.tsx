import { useEffect, useRef, useState, type ComponentProps, type PointerEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSoulOverlay } from '../context/SoulOverlayContext';
import { stripLanguage } from '../i18n';
import { useTooltipLayer } from '../magma/ui/components/Tooltip/MagmaTooltipLayer';
import { TooltipGroup } from '../magma/ui/components/Tooltip/tooltipEngine';
import { SoulSwarm } from './SoulSwarm';
import styles from './SoulButton.module.css';

const HOME_SCROLL = 120;
// The tooltip shows itself: on the home as soon as the button appears, on the other pages some time after
// entering each one. It only repeats until the visitor has talked to Soul
const PAGE_HINT = 12_000;
const HINT_EVERY = 45_000;
const HINT_LASTS = 3_200; // about three seconds in sight, after the tooltip's own delay

/** Soul, always at hand in the bottom right corner. The home introduces it at the top, so there it waits for the scroll. */
export const SoulButton = () => {
  const { language } = useLanguage();
  const { isOpen, openOverlay, messages } = useSoulOverlay();
  const page = stripLanguage(useLocation().pathname);
  const isHome = page === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [tooltips] = useState(() => new TooltipGroup());
  const { layer, bind } = useTooltipLayer(tooltips);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const es = language === 'es';
  const hasTalked = messages.length > 0;
  const label = hasTalked
    ? es ? 'Seguir con Soul' : 'Back to Soul'
    : es ? 'Pregunta a Soul' : 'Ask Soul';
  const isVisible = !isHome || isScrolled;
  const trigger = bind('soul', label) as ComponentProps<'button'>;
  const showTooltip = useRef(trigger.onPointerEnter);
  useEffect(() => { showTooltip.current = trigger.onPointerEnter; });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > HOME_SCROLL);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isVisible || isOpen) return;
    let timer: ReturnType<typeof setTimeout>;
    const inUse = () => buttonRef.current?.matches(':hover, :focus-visible');
    const show = () => {
      if (!document.hidden && !inUse()) showTooltip.current?.({ pointerType: 'mouse' } as PointerEvent<HTMLButtonElement>);
      timer = setTimeout(hide, HINT_LASTS);
    };
    const hide = () => {
      if (!inUse()) tooltips.hideAll();
      if (!hasTalked) timer = setTimeout(show, HINT_EVERY);
    };
    timer = setTimeout(show, isHome ? 0 : PAGE_HINT);
    return () => {
      clearTimeout(timer);
      tooltips.hideAll(true);
    };
  }, [page, isHome, isVisible, isOpen, hasTalked, tooltips]);

  return (
    <div ref={(el) => { buttonRef.current = el?.querySelector('button') ?? null; }} className={`${styles.root} ${isVisible ? '' : styles.hidden}`}>
      <button
        {...trigger}
        type="button"
        className={styles.button}
        onClick={() => {
          tooltips.hideAll(true);
          openOverlay();
        }}
        onKeyDown={(e) => { if (e.key === 'Escape') tooltips.hideAll(); }}
        aria-haspopup="dialog"
        aria-label={label}
      >
        <SoulSwarm size={56} vivid />
      </button>
      <div className={styles.tooltip}>{layer}</div>
    </div>
  );
};
