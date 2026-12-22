import { useEffect, useState } from 'react';
import { cellaApi } from '../cellaApi';
import { SEO } from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import pageLayout from '../styles/pageLayout.module.css';
import styles from './CellaMedical.module.css';

type Gate = 'checking' | 'locked' | 'open';

export const CellaMedical = () => {
  const { language } = useLanguage();
  const es = language === 'es';
  const [gate, setGate] = useState<Gate>('checking');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    fetch(cellaApi('/api/cella/session'), { credentials: 'same-origin' })
      .then((r) => r.json() as Promise<{ ok?: boolean }>)
      .then((d) => setGate(d.ok ? 'open' : 'locked'))
      .catch(() => setGate('locked'));
    return () => {
      meta.remove();
    };
  }, []);

  const unlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch(cellaApi('/api/cella/unlock'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.ok) setGate('open');
      else setError(res.status === 401 ? (es ? 'Contraseña incorrecta.' : 'Wrong password.') : es ? 'No se ha podido comprobar. Inténtalo de nuevo.' : 'Could not verify. Please try again.');
    } catch {
      setError(es ? 'No se ha podido comprobar. Inténtalo de nuevo.' : 'Could not verify. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className={`${pageLayout['page-wrapper']} ${styles.page}`}>
      <SEO
        title="Cella Medical Solutions | Álex Salmerón"
        description={es ? 'Caso de estudio privado.' : 'Private case study.'}
      />
      {gate === 'open' ? (
        <section className={styles.content}>
          <h1>Cella Medical Solutions</h1>
          {/* Case study content goes here. Serve it from the Worker after checking the session so it is not in the public bundle. */}
          <p>{es ? 'Contenido del caso de estudio próximamente.' : 'Case study content coming soon.'}</p>
        </section>
      ) : gate === 'locked' ? (
        <form className={styles.gate} onSubmit={unlock}>
          <h1>{es ? 'Caso de estudio privado' : 'Private case study'}</h1>
          <p>{es ? 'Introduce la contraseña que te envié por email.' : 'Enter the password I sent you by email.'}</p>
          <label htmlFor="cella-pass">{es ? 'Contraseña' : 'Password'}</label>
          <input
            id="cella-pass"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={Boolean(error)}
          />
          {error && <p role="alert" className={styles.error}>{error}</p>}
          <button type="submit" disabled={busy || !password}>{es ? 'Acceder' : 'Unlock'}</button>
        </form>
      ) : null}
    </main>
  );
};
