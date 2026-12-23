/// <reference types="@cloudflare/workers-types" />
import { sendEmail, type CellaEnv } from './cella-access';
import { TOPICS } from './soul-questions';

/**
 * Monday email with last week's totals. No AI, and no visitor's words: only counts by topic and outcome.
 * Uses the same secrets as the Cella emails: RESEND_API_KEY, OWNER_EMAIL, FROM_EMAIL.
 */

/** Mondays at 7:00 UTC: 8:00 in Spain in winter, 9:00 in summer. Same value as in wrangler.toml. */
export const REPORT_CRON = '0 7 * * MON';

export interface WeekTotal { week: string; topic: string; outcome: string; total: number }

const LABELS: Partial<Record<(typeof TOPICS)[number], string>> = {
  cella: 'Cella', planibu: 'Planibú', magma: 'Magma', metodo: 'método', formacion: 'formación', soul: 'Soul', web: 'esta web', otro: 'otros',
};
const label = (topic: string) => LABELS[topic as (typeof TOPICS)[number]] ?? topic;

const addDays = (day: string, days: number) => new Date(Date.parse(day) + days * 86_400_000).toISOString().slice(0, 10);
const short = (day: string) => new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(day));

/** Monday of the last complete week. */
export const lastWeek = (now: Date): string => {
  const today = now.toISOString().slice(0, 10);
  return addDays(today, -((now.getUTCDay() + 6) % 7) - 7);
};

export const buildReport = (rows: WeekTotal[], week: string): { subject: string; html: string } => {
  const current = rows.filter((r) => r.week === week);
  const sum = (list: WeekTotal[]) => list.reduce((n, r) => n + r.total, 0);
  const byTopic = (outcomes: string[]) => {
    const totals = new Map<string, number>();
    for (const r of current) if (outcomes.includes(r.outcome)) totals.set(r.topic, (totals.get(r.topic) ?? 0) + r.total);
    return [...totals].sort((a, b) => b[1] - a[1]);
  };
  const list = (title: string, items: [string, number][]) =>
    items.length ? `<h2 style="font-size:16px">${title}</h2><ul>${items.map(([t, n]) => `<li>${label(t)}: ${n}</li>`).join('')}</ul>` : '';

  const total = sum(current);
  const before = sum(rows.filter((r) => r.week === addDays(week, -7)));
  const count = `${total} ${total === 1 ? 'pregunta' : 'preguntas'}`;
  const dates = `${short(week)} – ${short(addDays(week, 6))}`;
  if (!total) {
    return { subject: `Soul: ninguna pregunta (${dates})`, html: `<p>Nadie ha preguntado nada a Soul esta semana. La anterior hubo ${before}.</p>` };
  }
  const missing = byTopic(['missing']);
  const noise = sum(current.filter((r) => ['nonsense', 'offtopic', 'manipulation'].includes(r.outcome)));
  return {
    subject: `Soul: ${count} (${dates})`,
    html: [
      `<p><strong>${count}</strong> del ${dates}. La semana anterior hubo ${before}.</p>`,
      list('Lo que no supo contestar', missing),
      missing.length ? '<p>Para leer las preguntas de los últimos 7 días: <code>npm run soul:questions -- --remote</code></p>' : '<p>No le ha faltado información para ninguna.</p>',
      list('De qué preguntan', byTopic(['answered', 'missing', 'unclear'])),
      noise ? `<p>Además, ${noise} sin relación contigo o sin sentido.</p>` : '',
    ].join(''),
  };
};

export async function sendWeeklyReport(db: D1Database, env: CellaEnv, now = new Date()): Promise<void> {
  if (!env.RESEND_API_KEY || !env.OWNER_EMAIL || !env.FROM_EMAIL) throw new Error('Soul report: the email secrets are missing');
  const week = lastWeek(now);
  const { results } = await db
    .prepare('SELECT week, topic, outcome, total FROM question_totals WHERE week IN (?1, ?2)')
    .bind(week, addDays(week, -7))
    .all<WeekTotal>();
  // Throwing marks the run as failed in Cloudflare; the totals are still there
  if (!(await sendEmail(env, { to: env.OWNER_EMAIL, ...buildReport(results, week) }))) throw new Error('Soul report: Resend rejected the email');
}
