import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Dribbble, ArrowUpRight, Lock } from 'lucide-react';
import { SEO } from '../components/SEO';
import { CellaAccessModal } from '../components/CellaAccessModal';
import { CardVideo } from '../components/CardVideo';
import { useLanguage } from '../context/LanguageContext';
import styles from './Projects.module.css';
import editorialStyles from '../styles/editorial.module.css';
import pageLayoutStyles from '../styles/pageLayout.module.css';

const MagmaCover = lazy(() => import('../magma/MagmaCover'));

interface ProjectItem {
  id: string;
  title: string;
  descEs: string;
  descEn: string;
  imageSrc?: string;
  imageWebp?: string;
  href?: string;
  isPlaceholder?: boolean;
  isDribbble?: boolean;
  isLocked?: boolean;
  /** A live cover instead of an image. */
  cover?: 'magma';
  /** Muted looping video (poster + MP4 under /public) instead of a still image. */
  video?: { src: string; poster: string };
}

export const Projects = () => {
  const { language, localize } = useLanguage();
  const [cellaOpen, setCellaOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projects: ProjectItem[] = [
    {
      id: 'planibu',
      title: 'Planibú',
      descEs: 'Plataforma de turismo colaborativo para descubrir y reservar experiencias locales auténticas en España. Diseño de producto completo desde la validación de la idea hasta el MVP.',
      descEn: 'Collaborative tourism platform to discover and book authentic local experiences in Spain. Full product design from idea validation to MVP launch.',
      imageSrc: '/resources-images/waykout-preview.png',
      imageWebp: '/resources-images/waykout-preview.webp',
      href: '/project/planibu',
      video: { src: '/waykout/planibu.mp4', poster: '/waykout/planibu.webp' },
      isPlaceholder: false,
    },
    {
      id: 'magma-design-system',
      title: 'Magma Motion Design System',
      descEs: 'Una librería de componentes en React con física líquida: Switch, Slider, Tabs y más. Tokens semánticos, accesibilidad con Base UI y un configurador interactivo para cada componente.',
      descEn: 'A React component library with liquid physics: Switch, Slider, Tabs and more. Semantic tokens, Base UI accessibility and an interactive configurator for each component.',
      href: '/projects/magma',
      cover: 'magma',
    },
    {
      id: 'dribbble',
      title: 'Dribbble',
      descEs: 'Exploraciones visuales, prototipos interactivos y conceptos de diseño de producto.',
      descEn: 'Visual explorations, interactive prototypes, and product design concepts.',
      imageSrc: '/dribbble-shots/shot-7-table-order-list-light.webp',
      imageWebp: '/dribbble-shots/shot-7-table-order-list-light.webp',
      href: '/project/dribbble',
      isPlaceholder: false,
    },
    {
      id: 'cella-medical',
      title: 'Cella Medical Solutions',
      descEs: 'Investigación UX y evolución del sistema de diseño para herramientas de planificación quirúrgica 3D guiadas por IA. Actualmente en desarrollo.',
      descEn: 'UX research and design system evolution for AI-guided 3D surgical planning tools. Currently in progress.',
      isPlaceholder: true,
      isLocked: true,
    }
  ];

  const sideProjects: ProjectItem[] = [
    {
      id: 'animal-rescue',
      title: 'Ayuda Incendios Madrid y Ávila 2025',
      descEs: 'Plataforma de coordinación de ayuda animal, desarrollada con IA durante los incendios de Madrid y Ávila para conectar necesidades y recursos cercanos.',
      descEn: 'Animal aid coordination platform, built with AI during the Madrid and Ávila wildfires to connect needs with nearby resources.',
      imageSrc: '/resources-images/animales-incendios-preview.png',
      imageWebp: '/resources-images/animales-incendios-preview.webp',
      href: '/project/animal-rescue',
      isPlaceholder: false,
    },
    {
      id: 'gaztelugatxe-tracker',
      title: 'Gaztelugatxe Tickets Tracker',
      descEs: 'Rastreador y automatizador de reservas para San Juan de Gaztelugatxe. Monitoriza en tiempo real las plazas que se liberan, avisa al usuario y completa la reserva tras su confirmación.',
      descEn: 'Real-time ticket tracker and booking automation for San Juan de Gaztelugatxe. Monitors slot releases, alerts the user, and auto-submits reservations upon confirmation.',
      imageSrc: '/resources-images/gaztelugatxe-preview.png',
      imageWebp: '/resources-images/gaztelugatxe-preview.webp',
      href: '/project/gaztelugatxe-tracker',
      isPlaceholder: false,
    }
  ];

  const renderProjectCard = (item: ProjectItem) => {
    if (item.isPlaceholder) {
      // A placeholder that already has a destination keeps its look but becomes a link
      // A locked card opens the access-request modal instead of navigating
      const Wrapper = (item.href ? Link : item.isLocked ? 'button' : 'div') as unknown as React.ComponentType<Record<string, unknown>>;
      const wrapperProps = item.href
        ? { to: localize(item.href), 'aria-label': item.title }
        : item.isLocked
          ? { type: 'button', onClick: () => setCellaOpen(true), 'aria-haspopup': 'dialog', style: { textAlign: 'left', font: 'inherit', cursor: 'pointer', color: 'inherit' } }
          : {};
      return (
        <li key={item.id} className={styles['project-card-item']}>
          <Wrapper {...wrapperProps} className={`${styles['project-card-media']} ${styles['project-placeholder-card']} ${!item.href && item.isLocked ? styles['project-locked-card'] : ''}`}>
            <div className={styles['project-placeholder-wireframe']} aria-hidden="true">
              <div className="w-full flex items-center justify-between pb-3 border-b border-black/[0.06] dark:border-white/[0.08]">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-black/10 dark:bg-white/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-black/10 dark:bg-white/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-black/10 dark:bg-white/10" />
                </div>
                <div className="w-16 h-2 rounded bg-black/10 dark:bg-white/10" />
              </div>
              <div className="w-full flex flex-col gap-2 pt-1">
                <div className="w-3/4 h-3.5 rounded bg-black/10 dark:bg-white/10" />
                <div className="w-1/2 h-2.5 rounded bg-black/10 dark:bg-white/10" />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="h-24 rounded-none bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.05]" />
                <div className="h-24 rounded-none bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.05]" />
              </div>
            </div>

            {!item.href && <div className={styles['project-placeholder-center']}>
              <span className={`${styles['project-placeholder-pill']} ${item.isLocked ? styles['project-placeholder-pill-action'] : ''}`}>
                {item.isLocked && (
                  <Lock size={16} strokeWidth={2} className="shrink-0" style={{ marginRight: '10px' }} aria-hidden="true" />
                )}
                <span>{item.isLocked ? (language === 'es' ? 'Solicitar acceso' : 'Request access') : (language === 'es' ? 'Próximamente' : 'Coming soon')}</span>
              </span>
            </div>}
          </Wrapper>

          <Wrapper
            {...wrapperProps}
            aria-label={undefined}
            className={`${editorialStyles['inset-site-media-copy']} ${pageLayoutStyles['type-site-body']} ${pageLayoutStyles['text-text-secondary']} ${item.href ? editorialStyles['resources-media-text-link'] : ''} ${!item.href && item.isLocked ? styles['project-locked-button'] : ''}`}
          >
            <h3 className={`inline font-normal ${pageLayoutStyles['text-text-primary']}`}>
              <span>{item.title}.</span>
            </h3>
            &nbsp;
            <p className="inline">
              <span>{language === 'es' ? item.descEs : item.descEn}</span>
            </p>
          </Wrapper>
        </li>
      );
    }

    return (
      <li key={item.id} className={styles['project-card-item']}>
        <Link
          to={localize(item.href!)}
          className={`${styles['project-card-media']} ${item.id === 'dribbble' ? styles['project-card-media-dribbble'] : ''} ${item.cover ? styles['project-card-media-cover'] : ''}`}
          aria-label={`${language === 'es' ? 'Ver proyecto' : 'View project'} ${item.title}`}
        >
          {item.cover === 'magma' ? (
            <>
              <Suspense fallback={null}><MagmaCover /></Suspense>
              <span className={styles['project-card-badge-new']}>{language === 'es' ? 'Nuevo' : 'New'}</span>
            </>
          ) : item.video ? (
            <CardVideo
              src={item.video.src}
              poster={item.video.poster}
              label={item.title}
              className={styles['project-card-video']}
            />
          ) : item.imageSrc ? (
            <picture>
              {item.imageWebp && <source srcSet={item.imageWebp} type="image/webp" />}
              <img
                src={item.imageSrc}
                alt={item.title}
                className={`${styles['project-card-img']} ${item.id === 'dribbble' ? styles['project-card-img-dribbble'] : ''}`}
                loading="eager"
                decoding="async"
              />
            </picture>
          ) : (
            <div className={styles['project-placeholder-wireframe']} aria-hidden="true">
              <div className="w-full flex items-center justify-between pb-3 border-b border-black/[0.06] dark:border-white/[0.08]">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className={`text-[11px] font-medium tracking-wider uppercase ${pageLayoutStyles['text-text-secondary']}`}>
                    {(language === 'es' ? 'Match Activo' : 'Active Match')}
                  </span>
                </div>
                <div className="w-16 h-2 rounded bg-emerald-500/20" />
              </div>
              <div className="w-full flex flex-col gap-2 pt-1">
                <div className="w-3/4 h-3.5 rounded bg-black/10 dark:bg-white/10" />
                <div className="w-1/2 h-2.5 rounded bg-black/10 dark:bg-white/10" />
              </div>
            </div>
          )}
        </Link>

        <Link
          to={localize(item.href!)}
          className={`${editorialStyles['inset-site-media-copy']} ${pageLayoutStyles['type-site-body']} ${pageLayoutStyles['text-text-secondary']} ${editorialStyles['resources-media-text-link']}`}
        >
          <h3 className={`inline font-normal ${pageLayoutStyles['text-text-primary']}`}>
            <span>{item.title}.</span>
          </h3>
          &nbsp;
          <p className="inline">
            <span>{language === 'es' ? item.descEs : item.descEn}</span>
          </p>
        </Link>
      </li>
    );
  };

  return (
    <main className={`${editorialStyles['resources-page']} ${pageLayoutStyles['page-wrapper']}`}>
      <SEO
        title={(language === 'es' ? 'Portfolio de Product Design y casos de estudio — Álex Salmerón' : 'Senior Product Designer Portfolio & Case Studies — Álex Salmerón')}
        description={(language === 'es' ? 'Explora casos de estudio de UX, Product Design y Design Systems por Álex Salmerón. +15 años resolviendo problemas complejos con diseño, Figma e IA.' : 'Explore UX, Product Design and Design Systems case studies by Álex Salmerón. 15+ years solving complex problems with user-centered design, Figma, and AI.')}
      />

      <div className={pageLayoutStyles['site-container']}>
        <header className={`col-span-full flex flex-col gap-48 pt-31 text-center site-desktop:pt-36 ${editorialStyles['resources-page-header']}`}>
          <h1 className={`${pageLayoutStyles['type-page-heading']} ${pageLayoutStyles['text-text-primary']}`}>
            {(language === 'es' ? 'Proyectos que dan forma a mejores experiencias digitales' : 'Projects shaping better digital experiences')}
          </h1>
          <div className={`mx-auto w-full max-w-[1100px] flex flex-col gap-6 text-left ${editorialStyles['type-page-intro']} ${editorialStyles['type-page-intro-wide']} ${pageLayoutStyles['text-text-secondary']}`}>
            <p>
              {(language === 'es' ? 'Una colección de exploraciones en la intersección del diseño de producto, los sistemas de diseño, la tecnología y la IA. Enfocado en crear experiencias digitales cuidadas, simplificar la complejidad y descubrir nuevas formas de resolver problemas relevantes a través del diseño.' : 'A collection of explorations at the intersection of Product Design, Design Systems, technology, and AI. Focused on creating thoughtful digital experiences, simplifying complexity, and uncovering new ways to solve meaningful problems through design.')}
            </p>
          </div>
        </header>
      </div>

      {/* Main Projects Section */}
      <section
        className={`${pageLayoutStyles['site-container']} ${styles['project-section-container']} ${styles['project-case-studies-section']}`}
      >
        <div className="flex items-center justify-center text-center">
          <h2 className={styles['project-section-title']}>
            {(language === 'es' ? 'Proyectos destacados' : 'Featured Projects')}
          </h2>
        </div>

        <ul className={styles['project-cards-grid']} role="list">
          {projects.map(renderProjectCard)}
        </ul>
      </section>

      {/* Side Projects Category */}
      <section className={`${pageLayoutStyles['site-container']} ${styles['project-section-container']} pt-16 site-desktop:pt-28`}>
        <div className="border-t border-[var(--border)] pt-12 site-desktop:pt-16 flex items-center justify-center text-center">
          <h2 className={styles['project-section-title']}>
            {(language === 'es' ? 'Cosas que he creado' : "Things I've Built")}
          </h2>
        </div>

        <ul className={styles['project-cards-grid']} role="list">
          {sideProjects.map(renderProjectCard)}
        </ul>
      </section>
      <CellaAccessModal open={cellaOpen} onClose={() => setCellaOpen(false)} />
    </main>
  );
};
