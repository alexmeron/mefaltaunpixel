import { cellaApi } from './cellaApi';
import { getSoulResponse } from './data/soul-knowledge';

export interface SoulTurn {
  role: 'user' | 'assistant';
  content: string;
}

/**
 * Asks Soul. The answer streams from the Worker (Workers AI); `onText` receives the whole text so far.
 * If the Worker is unreachable, rate-limited or errors (also in `vite dev`, where there is no Worker),
 * it falls back to the hand-written answers so the visitor always gets a reply.
 * Resolves with the final text, or `null` when `signal` aborted it.
 */
export async function askSoul(
  history: SoulTurn[],
  language: string,
  onText: (text: string) => void,
  signal: AbortSignal,
): Promise<string | null> {
  const lang = language === 'es' ? 'es' : 'en';
  try {
    const res = await fetch(cellaApi('/api/soul/chat'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })), lang }),
      signal,
    });
    if (!res.ok || !res.body) throw new Error(`soul ${res.status}`);
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let text = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
      onText(text);
    }
    text += decoder.decode();
    if (!text.trim()) throw new Error('empty');
    onText(text);
    return text;
  } catch {
    if (signal.aborted) return null;
    const question = [...history].reverse().find((m) => m.role === 'user')?.content ?? '';
    await new Promise((r) => setTimeout(r, 500));
    if (signal.aborted) return null;
    const text = getSoulResponse(question, lang);
    onText(text);
    return text;
  }
}
