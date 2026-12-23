/**
 * Soul leaves for a while when a visitor swears too much. Kept in the browser only: it is a joke with manners, not a
 * security measure (the Worker has its own limits), and nothing about who swears is sent or stored anywhere else.
 */
const STORAGE_KEY = 'soul-timeout';
const ALLOWED = 3;
const FORGOTTEN_AFTER = 60 * 60_000;
export const TIMEOUT_MS = 10 * 60_000;

interface Saved { swears: number[]; until: number }

const read = (): Saved => {
  try {
    const { swears, until } = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Partial<Saved>;
    return { swears: Array.isArray(swears) ? swears : [], until: Number(until) || 0 };
  } catch {
    return { swears: [], until: 0 }; // Prerendering, or storage blocked
  }
};
const save = (value: Saved) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch { /* Storage blocked: Soul is patient with this visitor */ }
};

/** When Soul comes back, or 0 if it is here. */
export const awayUntil = (now = Date.now()): number => {
  const { until } = read();
  return until > now ? until : 0;
};

/** Counts a question with swear words. Returns when Soul comes back if it was one too many, otherwise 0. */
export const countSwearing = (now = Date.now()): number => {
  const swears = [...read().swears.filter((at) => now - at < FORGOTTEN_AFTER), now];
  const until = swears.length > ALLOWED ? now + TIMEOUT_MS : 0;
  save({ swears: until ? [] : swears, until });
  return until;
};

export const clockTime = (at: number, es: boolean) =>
  new Date(at).toLocaleTimeString(es ? 'es-ES' : 'en-US', { hour: 'numeric', minute: '2-digit' });
