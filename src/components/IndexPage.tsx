import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import type { IndexEntry } from '../data/projects-data';
import { SEO } from './SEO';
import styles from './IndexPage.module.css';

interface IndexPageProps {
  title: string;
  subtitle: string;
  seo: { title: string; description: string };
  /** The home page: a very large title and bigger text throughout. */
  large?: boolean;
  children: ReactNode;
}

/** Text-first page. Shared by Home and Projects. */
export const IndexPage = ({ title, subtitle, seo, large = false, children }: IndexPageProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className={large ? `${styles.page} ${styles.large}` : styles.page}>
      <SEO title={seo.title} description={seo.description} />
      <header>
        <h1 className={styles.heading}>{title}</h1>
        <p className={styles.muted}>{subtitle}</p>
      </header>
      {children}
    </main>
  );
};

/** `centered`: on wide screens the heading is centred against the content instead of lining up with its first line. */
export const IndexSection = ({ title, centered = false, children }: { title: string; centered?: boolean; children: ReactNode }) => (
  <section className={centered ? `${styles.section} ${styles.centered}` : styles.section}>
    <h2 className={styles.heading}>{title}</h2>
    {children}
  </section>
);

export const IndexText = ({ children }: { children: ReactNode }) => <p className={styles.text}>{children}</p>;

interface EntryListProps {
  entries: IndexEntry[];
  /** Opens the access request of an entry that has no public case study. */
  onRequestAccess?: (id: string) => void;
}

export const EntryList = ({ entries, onRequestAccess }: EntryListProps) => {
  const { language, localize } = useLanguage();
  const es = language === 'es';

  return (
    <ul className={styles.list} role="list">
      {entries.map(({ id, title, role, year, summary, href }) => {
        const content = (
          <>
            <span className={styles.head}>
              <span className={styles.title}>{title}</span>{' '}
              {role && <span className={styles.role}>{role[language]}</span>}{' '}
              {year && <span className={styles.year}>{year[language]}</span>}
            </span>{' '}
            <span className={styles.summary}>{summary[language]}</span>
          </>
        );

        return (
          <li key={id}>
            {!href ? (
              <button type="button" className={styles.entry} aria-haspopup="dialog" onClick={() => onRequestAccess?.(id)}>
                {content}{' '}
                <span className={styles.summary}>
                  {es ? 'Caso de estudio privado. ' : 'Private case study. '}
                  <span className={styles.underline}>{es ? 'Solicitar acceso' : 'Request access'}</span>
                </span>
              </button>
            ) : href.startsWith('/') ? (
              <Link to={localize(href)} className={styles.entry}>{content}</Link>
            ) : (
              <a href={href} target="_blank" rel="noopener noreferrer" className={styles.entry}>
                {content}
                <span className="sr-only-fallback">{es ? ' (se abre en una pestaña nueva)' : ' (opens in a new tab)'}</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
};
