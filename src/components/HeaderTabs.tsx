import { useCallback, useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { TABS_PRESETS, indicatorFrame, indicatorPath, runLength, type TabsShape } from '../magma/ui/components/Tabs/tabsPhysics';
import tabs from '../magma/ui/components/Tabs/Tabs.module.css';
import styles from './Header.module.css';

const CONFIG = TABS_PRESETS.underline.magma;
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface HeaderTabsProps {
  label: string;
  /** Changes with the page: the indicator then moves to the link with `aria-current`, or hides if there is none. */
  active: string | null;
  children: ReactNode;
}

/** Magma's underline Tabs for site navigation: its styles and its physics, on real links instead of `role="tab"`. */
export const HeaderTabs = ({ label, active, children }: HeaderTabsProps) => {
  const track = useRef<HTMLElement>(null);
  const path = useRef<SVGPathElement>(null);
  const shape = useRef<TabsShape | null>(null);
  const frame = useRef(0);

  const draw = useCallback((next: TabsShape | null) => {
    shape.current = next;
    if (!track.current) return;
    path.current?.setAttribute('d', next ? indicatorPath('underline', CONFIG, next, track.current.clientWidth, track.current.clientHeight) : '');
  }, []);

  const go = useCallback((instant: boolean) => {
    cancelAnimationFrame(frame.current);
    const link = track.current?.querySelector<HTMLElement>('[aria-current]');
    if (!link) return draw(null);
    const dst = { l: link.offsetLeft, r: link.offsetLeft + link.offsetWidth };
    const rest: TabsShape = { ...dst, p: 0, dir: 1, phase: 0 };
    if (instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return draw(rest);
    // Coming from a page without an active link, it grows from the middle of the new one
    const middle = (dst.l + dst.r) / 2;
    const src = shape.current ?? { ...rest, l: middle, r: middle };
    const start = performance.now();
    const tick = (now: number) => {
      const raw = Math.max(0, now - start) / CONFIG.duration;
      if (raw >= runLength('underline')) return draw(rest);
      draw(indicatorFrame('underline', CONFIG, src, dst, raw));
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [draw]);

  const mounted = useRef(false);
  useBrowserLayoutEffect(() => {
    go(!mounted.current);
    mounted.current = true;
  }, [go, active]);

  // Fonts loading, a change of language or leaving the mobile layout move the links
  useEffect(() => {
    if (!track.current) return;
    let width = track.current.clientWidth;
    const observer = new ResizeObserver(() => {
      if (!track.current || track.current.clientWidth === width) return;
      width = track.current.clientWidth;
      go(true);
    });
    observer.observe(track.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [go]);

  return (
    <nav ref={track} aria-label={label} className={`${tabs.track} ${styles.tabs}`} data-variant="underline">
      <svg className={tabs.svg} aria-hidden="true"><path ref={path} className={tabs.path} /></svg>
      <ul className={styles.nav} role="list">{children}</ul>
    </nav>
  );
};
