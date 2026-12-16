import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { MagmaRootContext } from './inspector';
import { tokens } from './ui';
import styles from './Magma.module.css';

type Theme = 'light' | 'dark';

// Follows the portfolio topbar's theme toggle. Subscribing (rather than reading once) also catches the
// theme the topbar applies after the first render on a page reload.
const readTheme = (): Theme => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
const subscribeTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};

/** The Magma root: scoped tokens, theme and the element popups render into. */
export const MagmaShell = ({ children }: { children: ReactNode }) => {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => 'light' as Theme);
  const [rootEl, setRootEl] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MagmaRootContext.Provider value={rootEl}>
      <div ref={setRootEl} className={`${tokens.tokens} ${styles.root}`} data-mg-theme={theme}>
        {children}
      </div>
    </MagmaRootContext.Provider>
  );
};
