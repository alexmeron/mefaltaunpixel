import { useMemo, useRef, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { Code2, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MAGMA_COMPONENTS, type MagmaComponent } from './data';
import { DEMOS } from './registry';
import { TooltipGroup, useTooltipLayer, scope } from './ui';
import { useCardLoop } from './cardLoop';
import styles from './Gallery.module.css';

const subscribeTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};
const readDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

const Card = ({ item }: { item: MagmaComponent }) => {
  const { Demo } = DEMOS[item.id];
  const cardRef = useRef<HTMLElement>(null);
  const { localize, language } = useLanguage();
  const group = useMemo(() => new TooltipGroup(), []);
  const { layer, bind } = useTooltipLayer(group);
  const dark = useSyncExternalStore(subscribeTheme, readDark, () => false);
  const es = (language as string) === 'es';
  const tip = (key: string, label: string) => bind(key, label) as unknown as Record<string, never>;
  useCardLoop(item.id, cardRef, Number(item.index) - 1);

  const content = (
    <>
      <header className={styles.cardHead}>
        <h3 className={styles.name}><span className={styles.idx}>{item.index}</span>{item.name}</h3>
        <div className={styles.actions}>
          <button className={styles.iconBtn} disabled aria-label={`${item.name} code (coming soon)`} {...tip('code', es ? 'Código: próximamente' : 'Code: coming soon')}>
            <Code2 size={15} />
          </button>
          <Link className={styles.iconBtn} to={localize(item.detail)} aria-label={`${item.name} detail`} {...tip('open', es ? 'Abre el componente: configúralo, pruébalo y juega con él' : 'Open it to configure, test and play with it')}>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>
      <div className={styles.stage} data-stage>
        <Demo />
      </div>
    </>
  );

  return (
    <article ref={cardRef} className={`${styles.card} ${styles[item.size]}`}>
      <div className={`${scope.scope} ${dark ? styles.tipLight : styles.tipDark}`} style={{ display: 'contents' }}>{layer}</div>
      {content}
    </article>
  );
};

export const Gallery = () => {
  return (
    <section id="components" className={styles.section} aria-label="Components">
      <div className={styles.grid}>
        {MAGMA_COMPONENTS.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};
