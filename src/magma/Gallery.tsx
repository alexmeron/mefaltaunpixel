import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Code2, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MAGMA_COMPONENTS, type MagmaComponent } from './data';
import { DEMOS } from './registry';
import { InspectorRoot, InspectorTrigger } from './inspector';
import { useCardLoop } from './cardLoop';
import styles from './Gallery.module.css';

const Card = ({ item, inspectorOpen, onInspectorChange }: {
  item: MagmaComponent;
  inspectorOpen: boolean;
  onInspectorChange: (open: boolean) => void;
}) => {
  const { Demo, configurable } = DEMOS[item.id];
  const cardRef = useRef<HTMLElement>(null);
  const { localize } = useLanguage();
  useCardLoop(item.id, cardRef, Number(item.index) - 1);

  const content = (
    <>
      <header className={styles.cardHead}>
        <h3 className={styles.name}><span className={styles.idx}>{item.index}</span>{item.name}</h3>
        <div className={styles.actions}>
          <button className={styles.iconBtn} disabled aria-label={`${item.name} code (coming soon)`} title="Code — coming soon">
            <Code2 size={15} />
          </button>
          <Link className={styles.iconBtn} to={localize(item.detail)} aria-label={`${item.name} detail`} title="Open detail">
            <ArrowUpRight size={15} />
          </Link>
          {configurable && <InspectorTrigger className={styles.iconBtn} label={`${item.name} properties`} />}
        </div>
      </header>
      <div className={styles.stage} data-stage>
        <Demo />
      </div>
    </>
  );

  return (
    <article ref={cardRef} className={`${styles.card} ${styles[item.size]}`}>
      {configurable ? (
        <InspectorRoot open={inspectorOpen} onOpenChange={onInspectorChange} cardRef={cardRef}>{content}</InspectorRoot>
      ) : content}
    </article>
  );
};

export const Gallery = () => {
  // Only one inspector can be open at a time
  const [inspectorId, setInspectorId] = useState<string | null>(null);
  return (
    <section id="components" className={styles.section} aria-label="Components">
      <div className={styles.grid}>
        {MAGMA_COMPONENTS.map((item) => (
          <Card
            key={item.id}
            item={item}
            inspectorOpen={inspectorId === item.id}
            onInspectorChange={(open) => setInspectorId((cur) => (open ? item.id : cur === item.id ? null : cur))}
          />
        ))}
      </div>
    </section>
  );
};
