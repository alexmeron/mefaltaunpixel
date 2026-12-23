import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSoulOverlay, type SoulMessage } from '../context/SoulOverlayContext';
import { useSoulPlaceholder } from '../hooks/useSoulPlaceholder';
import { wantsContact } from '../data/soul-knowledge';
import { clockTime } from '../utils/soulTimeout';
import { MagmaDrawer } from '../magma/ui/components/Drawer/MagmaDrawer';
import { MagmaRootContext } from '../magma/ui/foundations/rootContext';
import { EmailLink } from './EmailLink';
import { SoulSwarm } from './SoulSwarm';
import styles from './SoulOverlay.module.css';
import soulPromptStyles from '../styles/soulPrompt.module.css';

/* ─── Helpers ─── */
const renderTextWithLinks = (text: string) => {
  // First split by markdown links [label](url)
  const mdParts = text.split(/(\[.*?\]\(.*?\))/g);
  return mdParts.map((mdPart, i) => {
    const mdMatch = mdPart.match(/\[(.*?)\]\((.*?)\)/);
    if (mdMatch) {
      const [, label, href] = mdMatch;
      // Pages of this site open without reloading; anything that is not a web page or an email stays as text
      if (/^\/(?!\/)/.test(href) && !href.endsWith('.pdf')) {
        return <Link key={`md-${i}`} to={href} className={styles['cv-link']}>{label}</Link>;
      }
      if (!/^(https:\/\/|mailto:|\/(?!\/))/.test(href)) return label;
      return (
        <a key={`md-${i}`} href={href} target="_blank" rel="noopener noreferrer" className={styles['cv-link']}>
          {label}
        </a>
      );
    }

    // Split plain text by raw URLs (http:// or https://)
    const urlParts = mdPart.split(/(https?:\/\/[^\s]+)/g);
    return urlParts.map((subPart, j) => {
      if (subPart.startsWith('http://') || subPart.startsWith('https://')) {
        const isInternal = subPart.includes('mefaltaunpixel.es');
        return (
          <a
            key={`url-${i}-${j}`}
            href={subPart}
            target={isInternal ? '_self' : '_blank'}
            rel={isInternal ? undefined : 'noopener noreferrer'}
            className={styles['cv-link']}
            style={{ textDecoration: 'underline', wordBreak: 'break-all' }}
          >
            {subPart}
          </a>
        );
      }

      // Handle **bold**
      const boldParts = subPart.split(/(\*\*.*?\*\*)/g);
      return boldParts.map((bPart, k) => {
        if (bPart.startsWith('**') && bPart.endsWith('**')) {
          return <strong key={`b-${i}-${j}-${k}`}>{bPart.slice(2, -2)}</strong>;
        }
        return bPart;
      });
    });
  });
};

const LIST_ITEM = /^\s*[*-]\s+/;

/* ─── Soul Right Drawer Component ─── */
export const SoulOverlay = ({ onClose }: { onClose: () => void }) => {
  const { t, language } = useLanguage();
  const { messages, status, away, ask, resetConversation } = useSoulOverlay();
  const es = language === 'es';
  const isBusy = status !== 'idle';
  const [input, setInput] = useState('');
  const [isSlow, setIsSlow] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLElement | null>(null);
  const [root, setRoot] = useState<HTMLElement | null>(null);
  const drawerPlaceholder = useSoulPlaceholder(input);

  const greetingText = React.useMemo(() => {
    const hour = new Date().getHours();
    let timeGreeting = "";

    if (language === 'es') {
      if (hour >= 5 && hour < 12) timeGreeting = "Buenos días";
      else if (hour >= 12 && hour < 20) timeGreeting = "Buenas tardes";
      else timeGreeting = "Buenas noches";
      return `${timeGreeting}. <span translate="no">Soy Soul</span>.<br />¿Qué quieres saber sobre Álex?`;
    }

    if (hour >= 5 && hour < 12) timeGreeting = "Good morning";
    else if (hour >= 12 && hour < 20) timeGreeting = "Good afternoon";
    else timeGreeting = "Good evening";
    return `${timeGreeting}. <span translate="no">I’m Soul</span>.<br />What do you want to know about Álex?`;
  }, [language]);

  const introText =
    language === 'es'
      ? "Soy el asistente de la web de Álex. Pregúntame lo que quieras sobre su experiencia, sus proyectos o su forma de trabajar, o empieza por una de estas."
      : "I'm the assistant on Álex's website. Ask me anything about his experience, his projects or the way he works, or start with one of these.";

  const SOUL_SUGGESTIONS = [
    { label: `👤 ${t('soul_suggestion_about')}`, key: "about" },
    { label: `💼 ${t('soul_suggestion_current')}`, key: "current" },
    { label: `⚡ ${t('soul_suggestion_skills')}`, key: "skills" },
    { label: `📍 ${t('soul_suggestion_located')}`, key: "located" },
    { label: `🐶 ${t('soul_suggestion_bronx')}`, key: "bronx" },
    { label: `🔗 ${t('soul_suggestion_social')}`, key: "social" },
  ];

  // The conversation sits right inside the drawer's scroll area. On opening, it starts at the end
  const attachChat = useCallback((chat: HTMLDivElement | null) => {
    const body = chat?.parentElement ?? null;
    bodyRef.current = body;
    body?.scrollTo({ top: body.scrollHeight, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const body = bodyRef.current;
    // Scrolls the body only: scrollIntoView would also move the panel and the page behind it
    body?.scrollTo({ top: body.scrollHeight, behavior: 'smooth' });
  }, [messages, status]);

  // Reassure the visitor when the answer takes longer than usual
  useEffect(() => {
    if (status !== 'thinking') return;
    const timer = setTimeout(() => setIsSlow(true), 5000);
    return () => {
      clearTimeout(timer);
      setIsSlow(false);
    };
  }, [status]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isBusy) return;
    ask(input);
    setInput('');
  };

  const handleReset = () => {
    resetConversation();
    inputRef.current?.focus({ preventScroll: true });
  };

  const notes = {
    basic: es ? 'Ahora mismo respondo en modo básico: puede que no entienda bien algunas preguntas.' : "I'm in basic mode right now, so I may not understand every question.",
    cut: es ? 'La respuesta se ha cortado. Puedes volver a preguntarme.' : 'The answer got cut off. You can ask me again.',
  };

  const renderMessage = (m: SoulMessage) => {
    const content = m.content;

    if (content.includes('[img:')) {
      const before = content.split('[img:')[0].trim();
      const imgMatch = content.match(/\[img:(.*?)\]/);
      const after = content.split(']')[1]?.trim() || '';
      return (
        <div className={styles['message-with-image']}>
          {before && <p>{renderTextWithLinks(before)}</p>}
          {imgMatch && (
            <img
              src={imgMatch[1]}
              alt={language === 'es' ? 'Ilustración de Soul' : 'Soul illustration'}
              className={styles['chat-image']}
            />
          )}
          {after && <p>{renderTextWithLinks(after)}</p>}
        </div>
      );
    }

    if (content.includes('|') && content.includes('\n|')) {
      const lines = content.split('\n');
      const tableLines = lines.filter((line) => line.trim().startsWith('|'));
      const otherLines = lines.filter((line) => !line.trim().startsWith('|'));
      const headers = tableLines[0]
        .split('|')
        .filter((s) => s.trim() !== '')
        .map((s) => s.trim());
      const rows = tableLines
        .slice(2)
        .map((line) =>
          line
            .split('|')
            .filter((s) => s.trim() !== '')
            .map((s) => s.trim())
        )
        .filter((row) => row.length > 0);

      return (
        <div className="message-content">
          {otherLines.map(
            (line, i) => line.trim() && <p key={i}>{renderTextWithLinks(line)}</p>
          )}
          <div className={styles['table-container']}>
            <table className={styles['soul-table']}>
              <thead>
                <tr>
                  {headers.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>
                        {cell.startsWith('**') ? (
                          <strong>{cell.replace(/\*\*/g, '')}</strong>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    return (
      <div className={styles['message-text']}>
        {content.trim().split(/\n\s*\n/).map((block, idx) => {
          const lines = block.split('\n').filter((line) => line.trim());
          const firstItem = lines.findIndex((line) => LIST_ITEM.test(line));
          const text = firstItem === -1 ? lines : lines.slice(0, firstItem);
          const items = firstItem === -1 ? [] : lines.slice(firstItem);
          return (
            <React.Fragment key={idx}>
              {text.length > 0 && (
                <p>
                  {text.map((line, lineIdx) => (
                    <React.Fragment key={lineIdx}>
                      {lineIdx > 0 && <br />}
                      {renderTextWithLinks(line)}
                    </React.Fragment>
                  ))}
                </p>
              )}
              {items.length > 0 && (
                <ul className={styles['message-list']}>
                  {items.map((line, itemIdx) => <li key={itemIdx}>{renderTextWithLinks(line.replace(LIST_ITEM, ''))}</li>)}
                </ul>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

  return (
    // The drawer mounts in here, which places it over the header
    <div ref={setRoot} className={styles['soul-drawer-root']}>
      {root && (
        <MagmaRootContext.Provider value={root}>
          <MagmaDrawer
            open
            onOpenChange={(open) => { if (!open) onClose(); }}
            trigger={<button type="button" hidden />}
            title="Soul"
            closeLabel={es ? 'Cerrar' : 'Close'}
            initialFocus={inputRef}
            className={styles['soul-drawer-panel']}
            footer={
              <div className={soulPromptStyles['soul-drawer-footer']}>
                <form
                  className={`${soulPromptStyles['hero-prompt-container']} soul-drawer-prompt-container`}
                  onSubmit={handleSubmit}
                >
                  <SoulSwarm size={24} />
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    maxLength={600}
                  disabled={away > 0}
                    aria-label={es ? 'Pregunta a Soul' : 'Ask Soul'}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      (away > 0 && (es ? `Soul vuelve a las ${clockTime(away, es)}` : `Soul is back at ${clockTime(away, es)}`)) ||
                      drawerPlaceholder ||
                      (language === 'es'
                        ? 'Pregunta cualquier cosa sobre Álex'
                        : 'Ask anything about Álex')
                    }
                    className={soulPromptStyles['hero-prompt-input']}
                  />
                  <div className={soulPromptStyles['hero-prompt-actions']}>
                    <button
                      type="submit"
                      className={soulPromptStyles['prompt-submit-btn']}
                      disabled={!input.trim() || isBusy}
                      title={es ? 'Enviar' : 'Send'}
                      aria-label={es ? 'Enviar' : 'Send'}
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </form>
                <p className={styles['soul-disclaimer']}>{es ? 'Soul usa IA y puede equivocarse. Las preguntas se guardan 7 días, sin registrar quién las hace: no escribas datos personales.' : 'Soul uses AI and can make mistakes. Questions are kept for 7 days, without recording who asks: please leave out personal details.'}</p>
              </div>
            }
          >
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className={styles['soul-drawer-reset']}
                aria-label={es ? 'Empezar otra conversación' : 'Start a new conversation'}
                title={es ? 'Empezar otra conversación' : 'Start a new conversation'}
              >
                <RotateCcw size={14} aria-hidden="true" />
              </button>
            )}
            <div className={styles['soul-greeting']}>
              <SoulSwarm size={180} vivid />
              <h2 className={styles['greeting-text']}>
                <span dangerouslySetInnerHTML={{ __html: greetingText }} />
              </h2>
              <p className={styles['soul-intro-text']}>{introText}</p>
              <div className={styles['suggestion-pills']}>
                {SOUL_SUGGESTIONS.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    className={styles['suggestion-pill']}
                    disabled={isBusy || away > 0}
                    onClick={() => ask(s.label, true)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {messages.length > 0 && (
              <div ref={attachChat} className={styles['chat-history']} role="log" aria-busy={isBusy}>
                {messages.map((m, i) => (
                  <div
                    key={m.id}
                    className={`${styles['chat-row']} ${styles[`chat-row--${m.role}`]}`}
                  >
                    {m.role === 'assistant' && (
                      <div className={styles['role-indicator']}>
                        <div className={styles['dot']} />
                        <span className={styles['role-name']}>Soul</span>
                      </div>
                    )}
                    <div className={`message-bubble ${styles[`message-bubble--${m.role}`]}`}>
                      {renderMessage(m)}
                    </div>
                    {(m.source === 'basic' || m.source === 'cut') && <p className={styles['message-note']}>{notes[m.source]}</p>}
                    {m.role === 'assistant' && !(isBusy && i === messages.length - 1) && wantsContact(messages[i - 1]?.content ?? '') && (
                      <div className={styles['contact-actions']}>
                        <EmailLink className={styles['contact-action']}>{es ? 'Escribirle un email' : 'Email him'}</EmailLink>
                        <a className={styles['contact-action']} href="https://www.linkedin.com/in/alexsalmeron/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a className={styles['contact-action']} href="/cv-alex-salmeron.pdf" target="_blank" rel="noopener noreferrer">{es ? 'Ver su CV' : 'See his resume'}</a>
                      </div>
                    )}
                  </div>
                ))}

                {status === 'thinking' && (
                  <div className={`${styles['chat-row']} ${styles['chat-row--assistant']} typing`}>
                    <div className={styles['role-indicator']}>
                      <div className={styles['dot']} />
                      <span className={styles['role-name']}>Soul</span>
                    </div>
                    <p className={styles['thinking']}>
                      {isSlow
                        ? es ? 'Dame un segundo, lo estoy mirando…' : 'Give me a second, looking into it…'
                        : es ? 'Pensando…' : 'Thinking…'}
                    </p>
                  </div>
                )}
              </div>
            )}
          </MagmaDrawer>
        </MagmaRootContext.Provider>
      )}
    </div>
  );
};
