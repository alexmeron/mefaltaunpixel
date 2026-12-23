import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SEO } from '../../components/SEO';
import { useLanguage } from '../../context/LanguageContext';
import { MediaPlaceholder as Media } from './MediaPlaceholder';
import { DemoVideo } from './DemoVideo';
import { DesignSystemExplorer } from '../../components/design-system/DesignSystemExplorer';
import { PublishingWorkflow } from './PublishingWorkflow';
import { SearchIntent } from './SearchIntent';
import base from '../ProjectDetail.module.css';
import styles from './WaykoutCaseStudy.module.css';

type L = [en: string, es: string];

const DETAILS: [L, L][] = [
  [['Category', 'Categoría'], ['Product Strategy · Product Design · Design Systems', 'Estrategia de producto · Diseño de producto · Sistemas de diseño']],
  [['Role', 'Rol'], ['Co-founder & Product Designer', 'Cofundador y Product Designer']],
  [['Team', 'Equipo'], ['1 designer, 1 developer', '1 diseñador, 1 desarrollador']],
  [['Timeline', 'Plazo'], ['6 months from validation to launch', '6 meses desde la validación hasta el lanzamiento']],
  [['Year', 'Año'], ['2025–2026', '2025–2026']],
];

const HERO_METRICS: [string, L][] = [
  ['100+', ['Booking requests in the first 3 months', 'Solicitudes de reserva en los primeros 3 meses']],
  ['40+', ['Hosts onboarded', 'Anfitriones incorporados']],
  ['50+', ['Published experiences', 'Experiencias publicadas']],
];

const OVERVIEW: [L, L][] = [
  [['Context', 'Contexto'], ['Planibú grew out of my passion for discovering local communities, their traditions and crafts. These experiences were difficult to find beyond mainstream tourism platforms and fragmented social media channels. It launched as Waykout and took its current name in 2026, when the project pivoted.', 'Planibú nació de mi pasión por descubrir comunidades locales, sus tradiciones y su artesanía. Estas experiencias eran difíciles de encontrar fuera de las plataformas turísticas masivas y de unas redes sociales fragmentadas. Se lanzó como Waykout y adoptó su nombre actual en 2026, cuando el proyecto pivotó.']],
  [['Objective', 'Objetivo'], ['Make authentic local experiences easier to discover while helping small providers reach new audiences without increasing their operational complexity.', 'Facilitar el descubrimiento de experiencias locales auténticas y ayudar a pequeños proveedores a llegar a nuevas audiencias sin aumentar su complejidad operativa.']],
  [['Solution', 'Solución'], ['A two-sided marketplace connecting travelers and local hosts, initially focused on the Region of Murcia.', 'Un marketplace de dos lados que conecta a viajeros con anfitriones locales, centrado inicialmente en la Región de Murcia.']],
  [['What I did', 'Qué hice'], ['Product design in Figma and prototyping in Miro with Claude. Product architecture with Claude. Design system based on shadcn/ui. Search intent research with Sistrix. The front-end was coded by my teammate, the developer on the team.', 'Diseño de producto en Figma y prototipado en Miro con Claude. Arquitectura de producto con Claude. Sistema de diseño basado en shadcn/ui. Investigación de intenciones de búsqueda con Sistrix. El front-end lo programó mi compañero, el desarrollador del equipo.']],
];

const VALIDATION_METRICS: [string, L][] = [
  ['€60', ['Advertising investment', 'Inversión en publicidad']],
  ['~100', ['Email sign-ups', 'Registros por email']],
  ['~€0.60', ['Cost per sign-up', 'Coste por registro']],
];

const PIPELINE: L[] = [
  ['Experience discovery', 'Descubrimiento de experiencias'],
  ['AI-assisted content generation', 'Generación de contenido asistida por IA'],
  ['Draft experience listing', 'Borrador de la ficha de experiencia'],
  ['Host outreach', 'Contacto con anfitriones'],
];

export const WaykoutCaseStudy = () => {
  const { localize, language } = useLanguage();
  const i = language === 'es' ? 1 : 0;
  const t = (en: string, es: string) => (i ? es : en);

  return (
    <main className={`${base['project-detail-page']} ${styles.page}`}>
      <SEO
        title={t("Planibú — Marketplace Product Design Case Study | Álex Salmerón", "Planibú — Caso de estudio de diseño de producto de un marketplace | Álex Salmerón")}
        description={t("How Álex Salmerón validated, designed and launched Planibú (formerly Waykout), a two-sided tourism marketplace connecting travelers with local experience providers.", "Cómo Álex Salmerón validó, diseñó y lanzó Planibú (antes Waykout), un marketplace turístico de dos lados que conecta a viajeros con proveedores de experiencias locales.")}
      />

      {/* Hero: same format and classes as the other project pages */}
      <header className={`${base['waykout-hero-section']} ${styles.hero}`}>
        <div className={base['waykout-hero-inner']}>
          <Link to={localize('/projects')} className={base['waykout-back-link']}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{t("Back to projects", "Volver a proyectos")}</span>
          </Link>

          <div className={base['waykout-hero-title-row']}>
            <svg viewBox="0 0 512 512" fill="none" className={base['waykout-logo']} aria-hidden="true">
              <rect width="512" height="512" fill="#F6085A" />
              <path d="M219.959 354.244H288.509C310.302 354.244 327.97 371.912 327.97 393.704V400.562L327.957 401.58C327.417 422.903 309.962 440.02 288.509 440.02H219.959C198.166 440.02 180.498 422.355 180.498 400.562V393.704L180.511 392.69C181.042 371.704 197.955 354.79 218.939 354.257L219.959 354.244ZM219.167 378.348C211.043 378.761 204.583 385.478 204.583 393.704V400.562L204.602 401.353C205.015 409.48 211.732 415.938 219.959 415.938H288.509C297.001 415.938 303.887 409.056 303.889 400.562V393.704L303.869 392.913C303.456 384.788 296.736 378.329 288.509 378.329H219.959L219.167 378.348Z" fill="white" />
              <path d="M255.588 85.9156C325.174 85.9156 380.739 140.165 380.739 206.06C380.738 271.955 325.174 326.205 255.588 326.205C186.002 326.205 130.438 271.955 130.438 206.06C130.438 140.165 186.002 85.9156 255.588 85.9156Z" stroke="white" strokeWidth="26.6988" />
              <path d="M255.588 90.9218C270.063 90.922 284.934 101.612 296.667 122.789C308.241 143.678 315.661 173.103 315.661 206.06C315.661 239.017 308.241 268.441 296.667 289.331C284.934 310.508 270.063 321.198 255.588 321.198C241.113 321.198 226.242 310.508 214.509 289.331C202.935 268.441 195.516 239.017 195.516 206.06C195.516 173.103 202.935 143.678 214.509 122.789C226.242 101.612 241.113 90.9218 255.588 90.9218Z" stroke="white" strokeWidth="16.6867" />
            </svg>
            <h1 className={base['waykout-title']}>Planibú</h1>
          </div>

          <p className={base['waykout-lead']}>{t("Building a tourism marketplace from idea to market", "Construyendo un marketplace turístico desde la idea hasta el mercado")}</p>

          <p className={base['waykout-body']}>
            {t("From validating market demand to designing, launching and evolving a marketplace connecting travelers with authentic local experiences.", "Desde validar la demanda del mercado hasta diseñar, lanzar y hacer evolucionar un marketplace que conecta a viajeros con experiencias locales auténticas.")}
          </p>

          <div className={`${base['waykout-meta-strip']} ${styles.metaStrip}`}>
            <dl className={`${base['waykout-meta-group']} ${styles.details}`}>
              {DETAILS.map(([term, value]) => (
                <div key={term[0]} className={base['waykout-meta-item']}>
                  <dt className={term[0] === 'Category' ? styles.srOnly : base['waykout-meta-label']}>{term[0] === 'Category' ? t('Disciplines', 'Disciplinas') : term[i]}</dt>
                  <dd className={term[0] === 'Category' ? styles.disciplines : base['waykout-meta-value']}>{value[i]}</dd>
                </div>
              ))}
            </dl>
            <div className={base['waykout-meta-cta']}>
              <a href="https://www.planibu.com" target="_blank" rel="noopener noreferrer" className={base['visit-project-link']}>
                <span>{t('Visit planibu.com', 'Visitar planibu.com')}</span>
                <ArrowUpRight size={14} strokeWidth={2.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <ul className={styles.heroMetrics}>
            {HERO_METRICS.map(([value, label]) => (
              <li key={label[0]}>
                <strong>{value}</strong>
                <span>{label[i]}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className={styles.wide}>
        <Media label={t("Product overview", "Resumen del producto")} ratio="16 / 10">
          <DemoVideo />
        </Media>
      </div>

      {/* Project overview */}
      <section className={`${styles.wide} ${styles.section}`} aria-labelledby="overview">
        <h2 id="overview" className={styles.kicker}>{t("Project overview", "Resumen del proyecto")}</h2>
        <div className={styles.overview}>
          {OVERVIEW.map(([title, text]) => (
            <div key={title[0]} className={styles.overviewRow}>
              <h3>{title[i]}</h3>
              <p>{title[0] === 'What I did' ? <strong>{text[i]}</strong> : text[i]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Market validation */}
      <section className={`${styles.wide} ${styles.section}`} aria-labelledby="validation">
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>{t("Market validation", "Validación de mercado")}</p>
          <h2 id="validation">{t("Validating demand before development", "Validar la demanda antes de desarrollar")}</h2>
          <p>{t("We combined keyword research with a landing page and paid acquisition campaigns, testing interest before investing in development.", "Combinamos investigación de palabras clave con una landing page y campañas de adquisición de pago para medir el interés antes de invertir en desarrollo.")}</p>
        </div>

        <ul className={styles.funnel}>
          {VALIDATION_METRICS.map(([value, label]) => (
            <li key={label[0]}>
              <strong>{value}</strong>
              <span>{label[i]}</span>
            </li>
          ))}
        </ul>

        <div className={styles.audience}>
          <p className={styles.audienceMetric}>
            <strong>70%+</strong>
            <span>{t("Female audience", "Audiencia femenina")}</span>
          </p>
          <p className={styles.audienceMetric}>
            <strong>30–60+</strong>
            <span>{t("Audience age range", "Rango de edad de la audiencia")}</span>
          </p>
          <p className={styles.audienceNote}>
            {t("In parallel, we researched and personally contacted local experience providers to build the initial catalog.", "En paralelo, investigamos y contactamos personalmente con proveedores locales de experiencias para construir el catálogo inicial.")}
          </p>
        </div>

        <div className={styles.sectionHead}>
          <h3 className={styles.subhead}>{t("From interest to booking intent", "Del interés a la intención de reserva")}</h3>
          <p>{t("With nearly 100 email sign-ups, we had an early indication of demand. But would people actually request a booking?", "Con casi 100 registros por email, teníamos una primera señal de demanda. Pero ¿solicitarían realmente una reserva?")}</p>
          <p>{t("We decided to launch without integrated payments, allowing us to test booking intent while keeping development and operational costs low.", "Decidimos lanzar sin pagos integrados, lo que nos permitía probar la intención de reserva manteniendo bajos los costes de desarrollo y operación.")}</p>
        </div>
      </section>

      {/* Discovery & search */}
      <section className={`${styles.wide} ${styles.section}`} aria-labelledby="search">
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>{t("Discovery & search", "Descubrimiento y búsqueda")}</p>
          <h2 id="search">{t("Adapting search to real user behavior", "Adaptar la búsqueda al comportamiento real de los usuarios")}</h2>
          <p>{t("Search logs revealed that travelers were searching for specific activities as well as destinations. We redesigned the search experience to support both behaviors within a single search field.", "Los registros de búsqueda revelaron que los viajeros buscaban actividades concretas además de destinos. Rediseñamos la experiencia de búsqueda para admitir ambos comportamientos en un único campo de búsqueda.")}</p>
        </div>

        <SearchIntent />
      </section>

      {/* Booking */}
      <section className={`${styles.wide} ${styles.section}`} aria-labelledby="booking">
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>{t("Booking experience", "Experiencia de reserva")}</p>
          <h2 id="booking">{t("From discovery to booking", "Del descubrimiento a la reserva")}</h2>
          <p>{t("We designed the booking experience around two priorities: helping travelers make confident decisions and reducing friction when requesting a booking.", "Diseñamos la experiencia de reserva en torno a dos prioridades: ayudar a los viajeros a decidir con confianza y reducir la fricción al solicitar una reserva.")}</p>
        </div>

        <div className={styles.bookingFlow}>
          <div className={styles.bookingBlock}>
            <div className={styles.sectionHead}>
              <h3 className={styles.subhead}>{t("Designing for informed decisions", "Diseñar para decidir con información")}</h3>
              <p>{t("We prioritized price, duration, location and ratings in the experience detail page, making essential information easy to find before requesting a booking.", "Priorizamos precio, duración, ubicación y valoraciones en la página de detalle de la experiencia, para que la información esencial fuera fácil de encontrar antes de solicitar una reserva.")}</p>
            </div>
            <div className={styles.catalogVideo}>
              <DemoVideo
                src={`${import.meta.env.BASE_URL}waykout/planibu-detail.mp4`}
                poster={`${import.meta.env.BASE_URL}waykout/planibu-detail.webp`}
                label={t("Experience detail page showing photos, duration, languages, price and the booking request form", "Página de detalle de una experiencia con fotos, duración, idiomas, precio y formulario de solicitud de reserva")}
              />
            </div>
          </div>

          <div className={styles.bookingBlock}>
            <div className={styles.sectionHead}>
              <p className={styles.kicker}>{t("Authentication", "Autenticación")}</p>
              <h3 className={styles.subhead}>{t("Removing passwords from the booking journey", "Eliminar las contraseñas del proceso de reserva")}</h3>
              <p>{t("Introduced passwordless authentication to simplify account creation and access through a one-time email verification code, removing the need to create or remember a password.", "Introdujimos la autenticación sin contraseña para simplificar el registro y el acceso mediante un código de verificación de un solo uso por email, sin necesidad de crear ni recordar una contraseña.")}</p>
            </div>
            <div className={styles.catalogVideo}>
              <DemoVideo
                src={`${import.meta.env.BASE_URL}waykout/planibu-passwordless.mp4`}
                poster={`${import.meta.env.BASE_URL}waykout/planibu-passwordless.webp`}
                label={t("Passwordless sign-in: choosing email and entering a one-time verification code", "Acceso sin contraseña: elegir email e introducir un código de verificación de un solo uso")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Design system */}
      <section className={`${styles.wide} ${styles.section}`} aria-labelledby="system">
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>{t("Design system", "Sistema de diseño")}</p>
          <h2 id="system">{t("Building the design system alongside the product", "Construir el sistema de diseño junto al producto")}</h2>
          <p>{t("I built a custom design system based on shadcn/ui, working alongside development to establish a shared language between design and code. Semantic tokens, reusable components and documentation helped maintain consistency as the product evolved.", "Construí un sistema de diseño propio basado en shadcn/ui, trabajando junto al desarrollo para establecer un lenguaje común entre diseño y código. Los tokens semánticos, los componentes reutilizables y la documentación ayudaron a mantener la coherencia a medida que el producto evolucionaba.")}</p>
        </div>

        <DesignSystemExplorer />
      </section>

      {/* Results */}
      <section className={`${styles.wide} ${styles.section}`} aria-labelledby="results">
        <div className={styles.results}>
          <div className={styles.sectionHead}>
            <p className={styles.kicker}>{t("Results", "Resultados")}</p>
            <h2 id="results">{t("From validation to real traction", "De la validación a una tracción real")}</h2>
            <p>{t("Within three months of launching, the marketplace generated over 100 booking requests while operating exclusively in the Region of Murcia.", "En los tres meses posteriores al lanzamiento, el marketplace generó más de 100 solicitudes de reserva operando exclusivamente en la Región de Murcia.")}</p>
          </div>
          <p className={styles.resultsFigure} aria-hidden="true">100+</p>
        </div>
      </section>

      {/* Product evolution */}
      <section className={`${styles.wide} ${styles.section} ${styles.last}`} aria-labelledby="evolution">
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>{t("Product evolution", "Evolución del producto")}</p>
          <h2 id="evolution">{t("The 2026 pivot: a new approach and a new name", "El pivote de 2026: nuevo enfoque y nuevo nombre")}</h2>
          <p>{t("The project launched as Waykout. In 2026, after learning from real users and hosts, I pivoted: I rebuilt the product independently, rethinking both its architecture and acquisition strategy, and it was renamed Planibú.", "El proyecto se lanzó como Waykout. En 2026, tras aprender de usuarios y anfitriones reales, pivoté: reconstruí el producto por mi cuenta, replanteando tanto su arquitectura como su estrategia de adquisición, y pasó a llamarse Planibú.")}</p>
          <p>{t("The new approach uses AI-assisted research to discover experiences, generate draft listings and introduce the platform to local providers through personalized outreach.", "El nuevo enfoque usa investigación asistida por IA para descubrir experiencias, generar borradores de fichas y presentar la plataforma a los proveedores locales mediante contacto personalizado.")}</p>
        </div>

        <ol className={styles.pipeline}>
          {PIPELINE.map((step) => (
            <li key={step[0]}>{step[i]}</li>
          ))}
        </ol>

        <PublishingWorkflow />

        <div className={styles.closing}>
          <p>{t("The project continues to evolve as Planibú", "El proyecto sigue evolucionando como Planibú")}</p>
          <a href="https://www.planibu.com" target="_blank" rel="noopener noreferrer" className={styles.cta}>
            {t('Visit planibu.com', 'Visitar planibu.com')} <ArrowUpRight size={16} aria-hidden="true" />
            <span className={styles.srOnly}> {t("(opens in a new tab)", "(se abre en una pestaña nueva)")}</span>
          </a>
        </div>
      </section>
    </main>
  );
};
