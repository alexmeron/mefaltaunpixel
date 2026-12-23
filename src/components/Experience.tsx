import { useLanguage, type Language } from '../context/LanguageContext';
import { canStartNow } from '../data/availability';
import index from './IndexPage.module.css';
import styles from './Experience.module.css';

interface Job {
  company: string;
  role: string | Record<Language, string>;
  /** Start and end year. Without an end, it is a current job. */
  years: [from: string, to?: string];
}

const EXPERIENCE: Job[] = [
  { company: 'Planibu.com', role: { en: 'Co-founder & Lead', es: 'Cofundador y Lead' }, years: ['2026'] },
  { company: 'Cella Medical Solutions', role: 'Lead Product Designer', years: canStartNow() ? ['2025', '2027'] : ['2025'] },
  { company: '❤️ DisplayNote', role: 'Senior Product Designer', years: ['2020', '2025'] },
  { company: 'StaymyWay / Operto', role: 'Senior Product Designer', years: ['2018', '2020'] },
  { company: 'Erasmusu', role: 'Product Designer', years: ['2017', '2018'] },
  { company: 'Upclose.me', role: 'Product Designer', years: ['2017', '2017'] },
  { company: 'Droiders / Streye', role: 'UI/UX Designer', years: ['2015', '2017'] },
  { company: 'Placeband', role: 'UI/UX Designer', years: ['2014', '2015'] },
  { company: 'PcComponentes', role: { en: 'Web Designer', es: 'Diseñador web' }, years: ['2013', '2014'] },
  { company: 'Pangea e-Solutions', role: { en: 'Graphic & Web Designer', es: 'Diseñador gráfico y web' }, years: ['2007', '2010'] },
];

export const Experience = () => {
  const { language } = useLanguage();
  const present = language === 'es' ? 'actualidad' : 'present';

  return (
    <ul className={styles.list} role="list">
      {EXPERIENCE.map(({ company, role, years: [from, to = present] }) => (
        <li key={company} className={`${index.head} ${styles.job}`}>
          <span className={index.title}>{company}</span>{' '}
          <span className={index.role}>{typeof role === 'string' ? role : role[language]}</span>{' '}
          <span className={index.year}>{from === to ? from : `${from}–${to}`}</span>
        </li>
      ))}
    </ul>
  );
};
