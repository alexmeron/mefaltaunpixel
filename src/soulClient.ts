import { cellaApi } from './cellaApi';
import { getSoulResponse } from './data/soul-knowledge';

export interface SoulTurn {
  role: 'user' | 'assistant';
  content: string;
}

/** ai: the model answered. basic: hand-written answer, because the model was not available. cut: it stopped halfway. */
export type SoulSource = 'ai' | 'basic' | 'cut';
export interface SoulAnswer { text: string; source: SoulSource }

/** `vite dev` has no Worker of its own: there Soul talks to `wrangler dev --port 8788`. */
const CHAT_URL = import.meta.env.DEV && import.meta.env.MODE !== 'test' ? 'http://localhost:8788/api/soul/chat' : null;

/** With no text for this long, stop waiting and answer without the model. */
const SILENCE_MS = 20_000;

/**
 * Asks Soul. The answer streams from the Worker and `onText` receives the whole text so far. If the Worker is
 * unreachable, over quota or silent, the visitor gets the hand-written answer instead.
 * Resolves to `null` when `signal` aborted it.
 */
export async function askSoul(
  history: SoulTurn[],
  language: string,
  onText: (text: string) => void,
  signal: AbortSignal,
  silenceMs = SILENCE_MS,
): Promise<SoulAnswer | null> {
  const lang = language === 'es' ? 'es' : 'en';
  const request = new AbortController();
  const stop = () => request.abort();
  signal.addEventListener('abort', stop);
  let timer = setTimeout(stop, silenceMs);
  let text = '';
  try {
    const res = await fetch(CHAT_URL ?? cellaApi('/api/soul/chat'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history.slice(-9).map(({ role, content }) => ({ role, content })), lang, page: window.location.pathname }),
      signal: request.signal,
    });
    if (!res.ok || !res.body || !res.headers.get('Content-Type')?.startsWith('text/plain')) throw new Error(`soul ${res.status}`);
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      clearTimeout(timer);
      timer = setTimeout(stop, silenceMs);
      text += decoder.decode(value, { stream: true });
      if (text.trim()) onText(text);
    }
    if (!text.trim()) throw new Error('empty');
    return { text, source: 'ai' };
  } catch {
    if (signal.aborted) return null;
    if (text.trim()) return { text, source: 'cut' };
    const [question = '', ...earlier] = history.filter((m) => m.role === 'user').map((m) => m.content).reverse();
    return { text: getSoulResponse(question, lang, { earlier, page: window.location.pathname }), source: 'basic' };
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', stop);
  }
}
