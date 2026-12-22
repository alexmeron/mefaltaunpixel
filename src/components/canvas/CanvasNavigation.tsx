import { useEffect, useRef } from 'react';
import styles from './InteractiveCanvas.module.css';

export interface CanvasNavigationItem {
  id: string;
  label: string;
}

interface Props {
  items: CanvasNavigationItem[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

/** Segmented control floating at the bottom of the canvas. */
export const CanvasNavigation = ({ items, activeId, onSelect }: Props) => {
  const listRef = useRef<HTMLDivElement>(null);

  // Keep the active option visible when the control scrolls (narrow screens). Scrolls the control only, never the page.
  useEffect(() => {
    const list = listRef.current;
    const button = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!list || !button || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2, behavior: 'smooth' });
  }, [activeId]);

  return (
    <div className={styles.nav} role="group" aria-label="Canvas steps" ref={listRef}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={styles.navItem}
          aria-pressed={activeId === item.id}
          onClick={() => onSelect(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};
