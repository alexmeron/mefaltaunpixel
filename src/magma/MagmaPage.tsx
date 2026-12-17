import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SEO } from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import { Gallery } from './Gallery';
import { MagmaShell } from './MagmaShell';
import styles from './Magma.module.css';

export const MagmaPage = () => {
  const { language, localize } = useLanguage();
  const x = (en: string, es: string) => (language === 'es' ? es : en);

  return (
    <MagmaShell>
      <SEO
        title="Motion Design System - Magma"
        description={x('Magma is a motion design system: React interface components with liquid physics, tactile interactions and precise animation you can feel.', 'Magma es un sistema de diseño de motion: componentes de interfaz en React con física líquida, interacciones táctiles y una animación precisa que se siente.')}
      />

      <main id="top">
        <section className={styles.hero}>
          <motion.div className={styles.heroInner} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link to={localize('/projects')} className={styles.backLink}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
              </svg>
              <span>{x('Back to projects', 'Volver a proyectos')}</span>
            </Link>

            <div className={styles.titleRow}>
              <svg className={styles.logo} xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" role="img" aria-label="Magma">
                <rect width="32" height="32" rx="9" fill="#29292D" />
                <path d="M5.5 16 C9.5 16 10.5 12 14 14 C18 16 19.5 20 26.5 16 A10.5 10.5 0 0 1 5.5 16Z" fill="#FFFFFF" />
                <circle cx="16" cy="16" r="10.5" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
              </svg>
              <h1 className={styles.title}>Magma</h1>
            </div>

            <p className={styles.lead}>{x('A motion design system of components with liquid physics, designed to be felt', 'Un sistema de diseño de motion con componentes de física líquida, pensados para sentirse')}</p>
            <p className={styles.body}>{x('A collection of 17 carefully crafted components, exploring interaction, motion and visual precision.', 'Una colección de 17 componentes hechos con mimo, que exploran la interacción, el movimiento y la precisión visual.')}</p>

            <div className={styles.metaStrip}>
              <div className={styles.metaGroup}>
                <div className={styles.metaItem}><span className={styles.metaLabel}>{x('Category', 'Categoría')}</span><span className={styles.metaValue}>Design System</span></div>
                <div className={styles.metaItem}><span className={styles.metaLabel}>{x('Year', 'Año')}</span><span className={styles.metaValue}>2026</span></div>
                <div className={styles.metaItem}><span className={styles.metaLabel}>{x('Role', 'Rol')}</span><span className={styles.metaValue}>Designer &amp; Developer</span></div>
              </div>
            </div>
          </motion.div>
        </section>

        <Gallery />

        <section className={styles.closing}>
          <h2 className={styles.closingTitle}>{x('Motion with purpose. Details that make a difference.', 'Movimiento con propósito. Detalles que marcan la diferencia.')}</h2>
          <p className={styles.closingText}>
            {x('Magma is a study in restraint. Seventeen components, each one tuned until the details stop being noticeable and start being felt.', 'Magma es un ejercicio de contención. Diecisiete componentes, cada uno afinado hasta que los detalles dejan de verse y empiezan a sentirse.')}
          </p>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>{x('Designed and built by Alex Salmerón.', 'Diseñado y desarrollado por Alex Salmerón.')}</p>
          <nav className={styles.footerLinks} aria-label="Footer">
            <Link to={localize('/')}>Portfolio</Link>
            <Link to={localize('/projects')}>{x('Projects', 'Proyectos')}</Link>
            <Link to={localize('/resources')}>{x('Resources', 'Recursos')}</Link>
          </nav>
        </div>
      </footer>
    </MagmaShell>
  );
};
