import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Previews.module.css';

/* Provisional visual examples used to judge the gallery composition.
   The final components (Button, Switch, Slider...) will replace these. */

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

export const InputPreview = () => {
  const [v, setV] = useState('');
  return (
    <label className={styles.field}>
      <span className={styles.label}>Email</span>
      <input className={styles.input} value={v} onChange={(e) => setV(e.target.value)} placeholder="pixel@mefaltaunpixel.es" />
    </label>
  );
};

export const TabsPreview = () => {
  const tabs = ['Overview', 'Activity', 'Settings'];
  const [active, setActive] = useState(tabs[0]);
  return (
    <div className={styles.tabs} role="tablist">
      {tabs.map((t) => (
        <button key={t} role="tab" aria-selected={active === t} className={cx(styles.tab, active === t && styles.tabOn)} onClick={() => setActive(t)}>
          {active === t && <motion.span layoutId="mg-tab-pill" className={styles.tabPill} transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
          <span className={styles.tabLabel}>{t}</span>
        </button>
      ))}
    </div>
  );
};

export const TooltipPreview = () => (
  <div className={styles.tipWrap}>
    <button className={cx(styles.btn, styles.btnSecondary)}>Hover me</button>
    <span className={styles.tip} role="tooltip">Quietly useful</span>
  </div>
);

export const ToastPreview = () => {
  const [toasts, setToasts] = useState<number[]>([]);
  const id = useRef(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const fire = () => {
    const n = ++id.current;
    setToasts((t) => [...t.slice(-2), n]);
    timers.current.push(window.setTimeout(() => setToasts((t) => t.filter((x) => x !== n)), 2600));
  };
  return (
    <div className={styles.toastArea}>
      <button className={cx(styles.btn, styles.btnSecondary)} onClick={fire}>Show toast</button>
      <div className={styles.toastStack}>
        <AnimatePresence>
          {toasts.map((n) => (
            <motion.div key={n} layout className={styles.toast} initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ type: 'spring', stiffness: 420, damping: 32 }}>
              <span className={styles.toastDot} /> Changes saved
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

