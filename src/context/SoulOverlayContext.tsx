import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { askSoul, type SoulSource } from '../soulClient';
import { getSoulResponse, isSwearing, quickMath, writtenAnswer } from '../data/soul-knowledge';
import { awayUntil, clockTime, countSwearing } from '../utils/soulTimeout';
import { useLanguage } from './LanguageContext';

export interface SoulMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  source?: SoulSource;
}

type SoulStatus = 'idle' | 'thinking' | 'answering';

interface SoulOverlayContextType {
  isOpen: boolean;
  openOverlay: (query?: string) => void;
  closeOverlay: () => void;
  messages: SoulMessage[];
  status: SoulStatus;
  /** Soul has left because of the swearing and comes back at this time. 0 when it is here. */
  away: number;
  /** `suggested`: one of the fixed suggestions, which already have a hand-written answer. */
  ask: (question: string, suggested?: boolean) => void;
  resetConversation: () => void;
}

const STORAGE_KEY = 'soul-conversation';
const MAX_KEPT = 40;

/** The conversation lives in this browser tab only and disappears when it is closed. */
const readConversation = (): SoulMessage[] => {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter((m) => m && typeof m.content === 'string' && (m.role === 'user' || m.role === 'assistant'));
  } catch {
    return []; // Prerendering, or storage blocked
  }
};
const saveConversation = (messages: SoulMessage[]) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-MAX_KEPT)));
  } catch { /* Storage blocked or full: the conversation still works until the page reloads */ }
};

const SoulOverlayContext = createContext<SoulOverlayContextType | undefined>(undefined);

export const SoulOverlayProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<SoulMessage[]>(readConversation);
  const [status, setStatus] = useState<SoulStatus>('idle');
  const [away, setAway] = useState(awayUntil);
  const latest = useRef(messages);
  const pending = useRef<AbortController | null>(null);

  useEffect(() => () => pending.current?.abort(), []);

  useEffect(() => {
    if (!away) return;
    const timer = setTimeout(() => setAway(0), away - Date.now());
    return () => clearTimeout(timer);
  }, [away]);

  const update = (next: SoulMessage[]) => {
    latest.current = next;
    setMessages(next);
  };

  const ask = async (text: string, suggested = false) => {
    const question = text.trim();
    if (!question || pending.current || away) return;
    const isFirst = latest.current.length === 0;
    update([...latest.current, { id: crypto.randomUUID(), role: 'user', content: question }]);

    const until = isSwearing(question) ? countSwearing() : 0;
    if (until) {
      const time = clockTime(until, language === 'es');
      update([...latest.current, {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: language === 'es'
          ? `Con este ya van cuatro. Me voy diez minutos a contemplar píxeles en silencio y te dejo este rato para reflexionar. Vuelvo a las ${time}, espero que con otro vocabulario.`
          : `That makes four. I'm off to contemplate pixels in silence for ten minutes, and I leave you the time to reflect. Back at ${time}, hopefully to a wider vocabulary.`,
      }]);
      saveConversation(latest.current);
      setAway(until);
      return;
    }

    // Suggestions, sums, and openers that match an entry word for word, do not need the model
    const written = suggested
      ? getSoulResponse(question, language)
      : quickMath(question, language) ?? (isFirst ? writtenAnswer(question, language) : null);
    if (written) {
      update([...latest.current, { id: crypto.randomUUID(), role: 'assistant', content: written }]);
      saveConversation(latest.current);
      return;
    }

    const controller = new AbortController();
    pending.current = controller;
    setStatus('thinking');
    saveConversation(latest.current);
    const history = latest.current;
    const id = crypto.randomUUID();
    const show = (content: string, source?: SoulSource) => update([...history, { id, role: 'assistant', content, source }]);

    const answer = await askSoul(history, language, (partial) => {
      if (controller.signal.aborted) return;
      setStatus('answering');
      show(partial);
    }, controller.signal);
    if (!answer) return;
    show(answer.text, answer.source);
    saveConversation(latest.current);
    pending.current = null;
    setStatus('idle');
  };

  const resetConversation = () => {
    pending.current?.abort();
    pending.current = null;
    setStatus('idle');
    update([]);
    saveConversation([]);
  };

  const openOverlay = (query = '') => {
    setIsOpen(true);
    void ask(query);
  };

  return (
    <SoulOverlayContext.Provider
      value={{ isOpen, openOverlay, closeOverlay: () => setIsOpen(false), messages, status, away, ask: (q, s) => void ask(q, s), resetConversation }}
    >
      {children}
    </SoulOverlayContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSoulOverlay = () => {
  const ctx = useContext(SoulOverlayContext);
  if (!ctx) throw new Error('useSoulOverlay must be used inside SoulOverlayProvider');
  return ctx;
};
