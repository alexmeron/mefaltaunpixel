import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
const MagmaCover = lazy(() => import('../magma/MagmaCover'));
import styles from './HomeFeatureSections.module.css';
import pageLayoutStyles from '../styles/pageLayout.module.css';

const Heading = ({ value }: { value: string }) => (
  <h2 className={styles['type-feature-heading']}>
    {value.split('\n').map((line, i, all) => (
      <React.Fragment key={i}>
        {line}
        {i < all.length - 1 && <br />}
      </React.Fragment>
    ))}
  </h2>
);

export const HomeFeatureSections: React.FC = () => {
  const { language, localize } = useLanguage();

  const copy = {
    es: {
      magma: {
        heading: "Magma, un sistema de diseño\ncon movimiento propio",
        body: "Diseño y código en una sola pieza: una librería de componentes React con física líquida, tokens semánticos y accesibilidad de serie. Pruébala con un configurador interactivo por componente.",
        cta: "Explorar Magma",
        link: "/projects/magma",
      },
      projects: {
        heading: "Diseño de producto\nde la idea al lanzamiento",
        body: "De MVPs de cero a uno a sistemas de diseño a gran escala. Estrategia, investigación de usuarios y oficio visual para crear productos consistentes.",
        cta: "Ver proyectos",
        link: "/projects",
        alt: "Planibú, plataforma de turismo colaborativo",
      }
    },
    en: {
      magma: {
        heading: "Magma, a design system\nwith its own motion",
        body: "Design and code in one piece: a React component library with liquid physics, semantic tokens and accessibility built in. Try it with an interactive configurator for every component.",
        cta: "Explore Magma",
        link: "/projects/magma",
      },
      projects: {
        heading: "Product design\nfrom idea to launch",
        body: "From zero-to-one MVPs to large-scale design systems. Grounded in user research, systems thinking and visual craft.",
        cta: "See projects",
        link: "/projects",
        alt: "Planibú, a collaborative tourism platform",
      }
    }
  };

  const text = language === 'es' ? copy.es : copy.en;

  return (
    <section id="how-it-works" className={styles['site-feature-container']}>
      {/* Magma: the star piece */}
      <div className={styles['site-feature-row']}>
        <div className={styles['site-feature-media-col']}>
          <Link to={localize(text.magma.link)} className={styles['feature-cover']} aria-label="Magma Motion Design System">
            <Suspense fallback={null}><MagmaCover /></Suspense>
          </Link>
        </div>
        <div className={styles['site-feature-copy-col']}>
          <div className={styles['site-feature-text-group']}>
            <Heading value={text.magma.heading} />
            <p className={pageLayoutStyles['type-site-body']}>{text.magma.body}</p>
          </div>
          <Link to={localize(text.magma.link)} className={styles['site-underline-link']}>
            {text.magma.cta}
          </Link>
        </div>
      </div>

      {/* Product design projects */}
      <div className={styles['site-feature-row']}>
        <div className={styles['site-feature-media-col']}>
          <Link to={localize(text.projects.link)} className={styles['feature-cover']} aria-label={text.projects.alt}>
            <img
              src="/waykout/planibu.webp"
              alt={text.projects.alt}
              loading="lazy"
              decoding="async"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </Link>
        </div>
        <div className={styles['site-feature-copy-col']}>
          <div className={styles['site-feature-text-group']}>
            <Heading value={text.projects.heading} />
            <p className={pageLayoutStyles['type-site-body']}>{text.projects.body}</p>
          </div>
          <Link to={localize(text.projects.link)} className={styles['site-underline-link']}>
            {text.projects.cta}
          </Link>
        </div>
      </div>
    </section>
  );
};
