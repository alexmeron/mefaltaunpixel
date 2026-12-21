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
            <p className={styles.body}>{x('A collection of 23 carefully crafted components, exploring interaction, motion and visual precision.', 'Una colección de 23 componentes hechos con mimo, que exploran la interacción, el movimiento y la precisión visual.')}</p>

            <div className={styles.metaStrip}>
              <div className={styles.metaGroup}>
                <div className={styles.metaItem}><span className={styles.metaLabel}>{x('Category', 'Categoría')}</span><span className={styles.metaValue}>Design System</span></div>
                <div className={styles.metaItem}><span className={styles.metaLabel}>{x('Year', 'Año')}</span><span className={styles.metaValue}>2026</span></div>
                <div className={styles.metaItem}><span className={styles.metaLabel}>{x('Role', 'Rol')}</span><span className={styles.metaValue}>Designer &amp; Developer</span></div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className={styles.process} aria-labelledby="magma-process">
          <p className={styles.processKicker}>{x('Process', 'Proceso')}</p>
          <h2 id="magma-process" className={styles.processTitle}>{x('From Figma to code, with Claude and ChatGPT.', 'De Figma al código, con Claude y ChatGPT.')}</h2>
          <ol className={styles.processSteps}>
            <li>
              <span className={styles.stepNum}>01</span>
              <h3>{x('Designed in Figma', 'Diseñado en Figma')}</h3>
              <p>{x('Every component starts in Figma: proportions, states, tokens and the motion I want it to have, defined before a line of code exists.', 'Cada componente nace en Figma: proporciones, estados, tokens y el movimiento que quiero que tenga, definidos antes de escribir una línea de código.')}</p>
            </li>
            <li>
              <span className={styles.stepNum}>02</span>
              <h3>{x('Built with Claude and ChatGPT', 'Construido con Claude y ChatGPT')}</h3>
              <p>{x('I use both as pair programmers: they turn the design and my notes into React, CSS and physics-based motion, and I iterate with them until it behaves the way I pictured it.', 'Uso ambos como compañeros de programación: convierten el diseño y mis notas en React, CSS y movimiento basado en física, e itero con ellos hasta que se comporta como lo imaginé.')}</p>
            </li>
            <li>
              <span className={styles.stepNum}>03</span>
              <h3>{x('Tuned by hand', 'Afinado a mano')}</h3>
              <p>{x('The last stretch is manual: I review the code, test every state in the browser and adjust values until the feel is right. The AI speeds up the work; the judgement stays with me.', 'El último tramo es manual: reviso el código, pruebo cada estado en el navegador y ajusto valores hasta que la sensación es la correcta. La IA acelera el trabajo; el criterio sigue siendo mío.')}</p>
            </li>
          </ol>
        </section>

        <Gallery />

        <section className={styles.closing}>
          <h2 className={styles.closingTitle}>{x('Motion with purpose. Details that make a difference.', 'Movimiento con propósito. Detalles que marcan la diferencia.')}</h2>
          <p className={styles.closingText}>
            {x('Magma is a study in restraint. Twenty-two components, each one tuned until the details stop being noticeable and start being felt.', 'Magma es un ejercicio de contención. Veintidós componentes, cada uno afinado hasta que los detalles dejan de verse y empiezan a sentirse.')}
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
