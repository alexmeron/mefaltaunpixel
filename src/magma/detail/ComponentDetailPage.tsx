import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SEO } from '../../components/SEO';
import { useLanguage } from '../../context/LanguageContext';
import { MAGMA_COMPONENTS } from '../data';
import { PanelSlotContext } from '../inspector';
import { MagmaShell } from '../MagmaShell';
import { DEMOS } from '../registry';
import { scope } from '../ui';
import base from '../slider/SliderDetail.module.css';
import styles from './ComponentDetail.module.css';

const copy = {
  en: {
    back: 'Magma',
    eyebrow: (n: string) => `Component ${n}`,
    lede: (name: string) => `An interactive preview of the ${name} component.`,
    seoTitle: (name: string) => `Magma ${name} — React component · Álex Salmerón`,
    seoDesc: (name: string) => `Interactive preview of the ${name} component from Magma, a collection of 18 React components.`,
    prev: 'Previous',
    next: 'Next',
  },
  es: {
    back: 'Magma',
    eyebrow: (n: string) => `Componente ${n}`,
    lede: (name: string) => `Una vista interactiva del componente ${name}.`,
    seoTitle: (name: string) => `Magma ${name} — componente de React · Álex Salmerón`,
    seoDesc: (name: string) => `Vista interactiva del componente ${name} de Magma, una colección de 18 componentes de React.`,
    prev: 'Anterior',
    next: 'Siguiente',
  },
} as const;

export const ComponentDetailPage = () => {
  const { id } = useParams();
  const { language, localize } = useLanguage();
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  const index = MAGMA_COMPONENTS.findIndex((c) => c.id === id);
  if (index === -1) return <Navigate to={localize('/projects/magma')} replace />;

  const item = MAGMA_COMPONENTS[index];
  const { Demo, configurable } = DEMOS[item.id];
  const t = copy[language];
  const prev = MAGMA_COMPONENTS[index - 1];
  const next = MAGMA_COMPONENTS[index + 1];

  return (
    <MagmaShell>
      <SEO title={t.seoTitle(item.name)} description={t.seoDesc(item.name)} />

      <main className={base.page}>
        <Link to={localize('/projects/magma')} className={base.back}><ArrowLeft size={14} />{t.back}</Link>
        <header className={base.head}>
          <p className={base.eyebrow}>{t.eyebrow(item.index)}</p>
          <h1 className={base.title}>{item.name}</h1>
          <p className={base.lede}>{t.lede(item.name)}</p>
        </header>

        <div className={configurable ? base.layout : styles.single}>
          <section className={`${scope.scope} ${base.canvas}`} aria-label={item.name}>
            <div className={`${base.stage} ${styles.stage}`}>
              <div className={styles.zoom}>
                <PanelSlotContext.Provider value={slot}><Demo /></PanelSlotContext.Provider>
              </div>
            </div>
          </section>
          {configurable && <div ref={setSlot} className={styles.slot} />}
        </div>

        <nav className={styles.pager} aria-label="Magma">
          {prev ? (
            <Link to={localize(prev.detail)}><ArrowLeft size={14} />{t.prev}<span>{prev.name}</span></Link>
          ) : <span />}
          {next && <Link to={localize(next.detail)} className={styles.nextLink}>{t.next}<span>{next.name}</span><ArrowRight size={14} /></Link>}
        </nav>
      </main>
    </MagmaShell>
  );
};
