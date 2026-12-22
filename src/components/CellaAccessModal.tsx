import { useEffect, useRef, useState } from 'react';
import { cellaApi } from '../cellaApi';
import { useLanguage } from '../context/LanguageContext';
import styles from './CellaAccessModal.module.css';

interface Props {
  open: boolean;
  onClose: () => void;
}

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'invalid';

export const CellaAccessModal = ({ open, onClose }: Props) => {
  const { language } = useLanguage();
  const es = language === 'es';
  const ref = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const close = () => {
    onClose();
    setTimeout(() => {
      setStatus('idle');
      setEmail('');
    }, 200);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const company = String(new FormData(e.currentTarget).get('company') ?? '');
    setStatus('sending');
    try {
      const res = await fetch(cellaApi('/api/cella/request'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, lang: language, company }),
      });
      setStatus(res.ok ? 'sent' : res.status === 400 ? 'invalid' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const msg = {
    invalid: es ? 'Revisa tu email.' : 'Please check your email.',
    error: es ? 'No se ha podido enviar. Inténtalo de nuevo.' : 'Could not send. Please try again.',
  };

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="cella-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && close()}
    >
      <div className={styles.body}>
        <button type="button" className={styles.close} onClick={close} aria-label={es ? 'Cerrar' : 'Close'}>×</button>
        <h2 id="cella-title" className={styles.title}>{es ? 'Caso de estudio privado' : 'Private case study'}</h2>

        {status === 'sent' ? (
          <>
            <p className={styles.text} role="status">
              {es
                ? 'Solicitud enviada. Te escribiré con el acceso en cuanto la revise.'
                : "Request sent. I'll email you the access once I've reviewed it."}
            </p>
            <button type="button" className={styles.submit} onClick={close}>{es ? 'Cerrar' : 'Close'}</button>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className={styles.text}>
              {es
                ? 'Este proyecto está protegido con contraseña. Déjame tu email y te enviaré el acceso.'
                : "This project is password protected. Leave your email and I'll send you the access."}
            </p>
            <label className={styles.label} htmlFor="cella-email">Email</label>
            <input
              id="cella-email"
              className={styles.input}
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={es ? 'tu@email.com' : 'you@email.com'}
              aria-invalid={status === 'invalid'}
            />
            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className={styles.trap} />
            {(status === 'invalid' || status === 'error') && (
              <p className={styles.error} role="alert">{msg[status]}</p>
            )}
            <button type="submit" className={styles.submit} disabled={status === 'sending' || !email}>
              {status === 'sending' ? (es ? 'Enviando…' : 'Sending…') : es ? 'Solicitar acceso' : 'Request access'}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
};
