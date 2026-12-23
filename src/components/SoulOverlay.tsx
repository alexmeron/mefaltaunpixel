import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { askSoul } from '../soulClient';
import { useSoulPlaceholder } from '../hooks/useSoulPlaceholder';
import styles from './SoulOverlay.module.css';
import soulPromptStyles from '../styles/soulPrompt.module.css';

/* ─── Types ─── */
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

/* ─── Helpers ─── */
const renderTextWithLinks = (text: string) => {
  // First split by markdown links [label](url)
  const mdParts = text.split(/(\[.*?\]\(.*?\))/g);
  return mdParts.map((mdPart, i) => {
    const mdMatch = mdPart.match(/\[(.*?)\]\((.*?)\)/);
    if (mdMatch) {
      const isInternal = !mdMatch[2].startsWith('mailto:') && (mdMatch[2].startsWith('/') || mdMatch[2].includes('mefaltaunpixel.es'));
      return (
        <a
          key={`md-${i}`}
          href={mdMatch[2]}
          target={isInternal ? '_self' : '_blank'}
          rel={isInternal ? undefined : 'noopener noreferrer'}
          className={styles['cv-link']}
          style={{ textDecoration: 'underline' }}
        >
          {mdMatch[1]}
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

/** Streams Soul's answer into the message list: the bubble appears with the first text and grows from there. */
const respond = async (
  history: { role: 'user' | 'assistant'; content: string }[],
  language: string,
  signal: AbortSignal,
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>,
  setIsTyping: (typing: boolean) => void,
  onDone: () => void,
) => {
  const id = nextMessageId('assistant');
  let started = false;
  const text = await askSoul(history, language, (content) => {
    if (signal.aborted) return;
    if (!started) {
      started = true;
      setIsTyping(false);
      setMessages((prev) => [...prev, { id, role: 'assistant', content }]);
    } else {
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, content } : m)));
    }
  }, signal);
  if (text === null) return;
  setIsTyping(false);
  onDone();
  if (text.includes('[/cv-alex-salmeron.pdf]')) window.open('/cv-alex-salmeron.pdf', '_blank');
};

/* ─── Soul Right Drawer Component ─── */
let messageSeq = 0;
const nextMessageId = (role: string) => `${role}-${Date.now()}-${++messageSeq}`;

export const SoulOverlay = ({
  initialQuery,
  onClose,
}: {
  initialQuery: string;
  onClose: () => void;
}) => {
  const { t, language } = useLanguage();
  const trimmedInitial = initialQuery?.trim() || '';

  const [messages, setMessages] = useState<Message[]>(() => {
    if (trimmedInitial) {
      return [
        {
          id: nextMessageId('user'),
          role: 'user',
          content: trimmedInitial,
        },
      ];
    }
    return [];
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState<boolean>(() => Boolean(trimmedInitial));
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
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
      ? "¡Hola! Estoy aquí para responder cualquier pregunta sobre Alex, su experiencia y su forma de trabajar. Puedes elegir uno de los prompts sugeridos o preguntarme directamente lo que quieras saber."
      : "Hi! I'm here to answer any questions about Alex, his experience, and the way he works. You can choose one of the suggested prompts or simply ask me anything you'd like to know.";

  const SOUL_SUGGESTIONS = [
    { label: `👤 ${t('soul_suggestion_about')}`, key: "about" },
    { label: `💼 ${t('soul_suggestion_current')}`, key: "current" },
    { label: `⚡ ${t('soul_suggestion_skills')}`, key: "skills" },
    { label: `📍 ${t('soul_suggestion_located')}`, key: "located" },
    { label: `🐶 ${t('soul_suggestion_bronx')}`, key: "bronx" },
    { label: `🔗 ${t('soul_suggestion_social')}`, key: "social" },
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Lock body scroll and listen for Escape key
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  // Cancel any answer still streaming when the drawer closes
  useEffect(() => () => abortRef.current?.abort(), []);

  // Answer the question the drawer was opened with
  useEffect(() => {
    if (!trimmedInitial) return;
    const controller = new AbortController();
    abortRef.current = controller;
    void respond(
      [{ role: 'user', content: trimmedInitial }],
      language,
      controller.signal,
      setMessages,
      setIsTyping,
      () => setTimeout(() => inputRef.current?.focus(), 100),
    );
    return () => controller.abort();
  }, [trimmedInitial, language]);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 250);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = (text: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: nextMessageId('user'),
      role: 'user',
      content: messageText.trim(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const history = [...messages, userMessage].map(({ role, content }) => ({ role, content }));
    void respond(history, language, controller.signal, setMessages, setIsTyping, () =>
      setTimeout(() => inputRef.current?.focus(), 100),
    );
  };

  const renderMessage = (m: Message) => {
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

    if (content.includes('[/cv-alex-salmeron.pdf]')) {
      const parts = content.split('[/cv-alex-salmeron.pdf]');
      return (
        <p>
          {parts[0].trim() && renderTextWithLinks(parts[0].trim())}
          <a
            href="/cv-alex-salmeron.pdf"
            target="_blank"
            rel="noreferrer"
            className={styles['cv-link']}
            style={{ margin: '0 4px', textDecoration: 'underline' }}
          >
            cv-alex-salmeron.pdf
          </a>
          {parts[1]?.trim() && renderTextWithLinks(parts[1].trim())}
        </p>
      );
    }

    const paragraphs = content.split('\n\n');
    return (
      <div className="message-text-paragraphs">
        {paragraphs.map((p, idx) => (
          <p key={idx} style={idx > 0 ? { marginTop: '10px' } : undefined}>
            {p.split('\n').map((line, lineIdx) => (
              <React.Fragment key={lineIdx}>
                {lineIdx > 0 && <br />}
                {renderTextWithLinks(line)}
              </React.Fragment>
            ))}
          </p>
        ))}
      </div>
    );
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className={styles['soul-drawer-backdrop']}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Right Drawer Panel */}
      <motion.aside
        className={styles['soul-drawer-panel']}
        role="dialog"
        aria-label="Soul AI Assistant"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
      >
        {/* Drawer Header Actions */}
        <div className={styles['soul-drawer-header']}>
          <div className={styles['soul-drawer-actions']}>
            <button
              onClick={onClose}
              className={styles['soul-drawer-action-btn']}
              aria-label="Close drawer"
              title={language === 'es' ? 'Cerrar' : 'Close'}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Drawer Scrollable Content */}
        <div className={styles['soul-drawer-body']}>
          <div className={styles['soul-greeting']}>
            <div className={styles['soul-avatar-wrapper']}>
              <img
                src="/soul-mascot.png"
                alt={language === 'es' ? 'Mascota de Soul' : 'Soul mascot'}
                className={styles['soul-avatar-img']}
              />
            </div>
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
                  onClick={() => handleSend(s.label)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {messages.length > 0 && (
            <div className={styles['chat-history']}>
              {messages.map((m) => (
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
                </div>
              ))}

              {isTyping && (
                <div className={`${styles['chat-row']} ${styles['chat-row--assistant']} typing`}>
                  <div className={styles['role-indicator']}>
                    <div className={styles['dot']} />
                    <span className={styles['role-name']}>Soul</span>
                  </div>
                  <div className={styles['typing-bubbles']}>
                    <span className={styles['bubble']} />
                    <span className={styles['bubble']} />
                    <span className={styles['bubble']} />
                  </div>
                </div>
              )}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Drawer Footer Input */}
        <div className={soulPromptStyles['soul-drawer-footer']}>
          <form
            className={`${soulPromptStyles['hero-prompt-container']} soul-drawer-prompt-container`}
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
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
                disabled={!input.trim() || isTyping}
                title="Send"
                aria-label="Submit prompt"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </form>
        </div>
      </motion.aside>
    </>
  );
};
