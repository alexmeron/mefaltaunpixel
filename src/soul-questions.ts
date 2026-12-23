/// <reference types="@cloudflare/workers-types" />
/**
 * Anonymous log of what visitors ask Soul. Never the answers, the conversation, the IP or the time of day.
 * The text lives for 7 days; after that only weekly counts by topic and outcome remain.
 */

/** Fixed list: the totals are kept for good, so they must never hold words written by a visitor. */
export const TOPICS = [
  'perfil', 'experiencia', 'liderazgo', 'proyectos', 'cella', 'planibu', 'magma', 'metodo', 'habilidades',
  'formacion', 'disponibilidad', 'salario', 'contacto', 'personal', 'web', 'soul', 'otro',
] as const;

export const KEEP_DAYS = 7;

/** For the rest (nonsense, off-topic, manipulation) the count is enough. */
const KEEP_TEXT = ['answered', 'missing', 'unclear'];

const plain = (text: string) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

export const toTopic = (raw: string): string => TOPICS.find((t) => t === plain(raw)) ?? 'otro';

/** Best effort: a name inside a sentence can still slip through, hence the notice in the drawer. */
export const anonymize = (text: string): string =>
  text
    .replace(/\p{C}+/gu, ' ')
    .replace(/[^\s@<>(),;]+@[^\s@<>(),;]+/g, '[email]')
    .replace(/(?:https?:\/\/|www\.)\S+/gi, '[link]')
    .replace(/\b(?:[a-z0-9-]+\.)+[a-z]{2,}\/\S*/gi, '[link]')
    .replace(/(^|[\s(])@[\w.]+/g, '$1[user]')
    .replace(/\b[XYZ]?\d{7,8}[ -]?[A-Z]\b/gi, '[id]')
    // Seven digits or more, however they are spaced; "2020-2025" is a range of years
    .replace(/\+?\(?\d(?:[\s().-]*\d){6,}/g, (n) => (/^(?:19|20)\d\d\s*-\s*(?:19|20)\d\d$/.test(n) ? n : '[number]'))
    .replace(/\b([Mm]e llamo|[Mm]i nombre es|[Mm]y name is)\s+\p{L}+(?:\s+\p{Lu}[\p{L}'-]*){0,3}/gu, '$1 [name]')
    .replace(/\b([Ss]oy|I[’']m|I am)\s+\p{Lu}[\p{L}'-]*(?:\s+\p{Lu}[\p{L}'-]*){0,3}/gu, '$1 [name]')
    .replace(/\s+/g, ' ')
    .trim();

export interface AskedQuestion { question: string; lang: string; outcome: string; topic: string }

export async function recordQuestion(db: D1Database, asked: AskedQuestion, now = new Date()): Promise<void> {
  const day = now.toISOString().slice(0, 10);
  const topic = toTopic(asked.topic);
  const writes = [
    db
      .prepare(`INSERT INTO question_totals (week, topic, outcome, total) VALUES (date(?1, 'weekday 0', '-6 days'), ?2, ?3, 1)
        ON CONFLICT (week, topic, outcome) DO UPDATE SET total = total + 1`)
      .bind(day, topic, asked.outcome),
  ];
  if (KEEP_TEXT.includes(asked.outcome)) {
    writes.push(
      db
        .prepare('INSERT INTO questions (day, lang, topic, outcome, question) VALUES (?1, ?2, ?3, ?4, ?5)')
        .bind(day, asked.lang, topic, asked.outcome, anonymize(asked.question)),
    );
  }
  await db.batch(writes);
}

/** Runs every night (wrangler.toml, [triggers]). */
export async function deleteOldQuestions(db: D1Database, now = new Date()): Promise<void> {
  await db
    .prepare('DELETE FROM questions WHERE day <= date(?1, ?2)')
    .bind(now.toISOString().slice(0, 10), `-${KEEP_DAYS} days`)
    .run();
}
