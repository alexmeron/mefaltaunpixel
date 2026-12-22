import { DemoVideo } from './DemoVideo';
import { useLanguage } from '../../context/LanguageContext';
import styles from './WaykoutCaseStudy.module.css';

const base = import.meta.env.BASE_URL;
const file = (name: string) => `${base}waykout/${name}`;

const PATTERNS = {
  src: file('planibu-search-patterns.mp4'),
  poster: file('planibu-search-patterns.webp'),
  label: [
    'A single search field handling both destinations and activities: typing “Cart” suggests Cartagena, typing “yoga” suggests yoga experiences.',
    'Un único campo de búsqueda que admite destinos y actividades: al escribir “Cart” sugiere Cartagena y al escribir “yoga” sugiere experiencias de yoga.',
  ],
};

const CATALOG = {
  src: file('planibu-catalog.mp4'),
  poster: file('planibu-catalog.webp'),
  label: [
    'Browsing craft workshops in Murcia, setting a €25 price limit, clearing filters and exploring the map.',
    'Explorando talleres de artesanía en Murcia, fijando un precio máximo de 25 €, quitando filtros y explorando el mapa.',
  ],
};

export const SearchIntent = () => {
  const i = useLanguage().language === 'es' ? 1 : 0;

  return (
    <>
      <div className={styles.catalogVideo}>
        <DemoVideo src={PATTERNS.src} poster={PATTERNS.poster} label={PATTERNS.label[i]} />
      </div>

      <div className={styles.catalog}>
        <div className={styles.catalogHead}>
          <h3>{i ? 'Explorando el catálogo' : 'Exploring the catalog'}</h3>
          <p>{i ? 'Para los viajeros sin un plan concreto, explorar por categoría, ubicación y preferencias ofrecía otra forma de descubrir experiencias locales.' : 'For travelers without a specific plan in mind, browsing by category, location and preferences offered another way to discover local experiences.'}</p>
        </div>
        <div className={styles.catalogVideo}>
          <DemoVideo src={CATALOG.src} poster={CATALOG.poster} label={CATALOG.label[i]} />
        </div>
      </div>
    </>
  );
};
