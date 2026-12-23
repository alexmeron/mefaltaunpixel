import { afterEach, expect, it, vi } from 'vitest';
import { REPORT_CRON, buildReport, lastWeek, sendWeeklyReport } from '../soul-report';
import worker from '../worker';

const row = (week: string, topic: string, outcome: string, total: number) => ({ week, topic, outcome, total });
const ROWS = [
  row('2026-12-14', 'magma', 'answered', 5), row('2026-12-14', 'salario', 'missing', 3),
  row('2026-12-14', 'otro', 'offtopic', 2), row('2026-12-07', 'magma', 'answered', 4),
];
const SECRETS = { RESEND_API_KEY: 'k', OWNER_EMAIL: 'owner@example.com', FROM_EMAIL: 'soul@example.com' };
const fakeDb = () => {
  const run = vi.fn();
  const all = vi.fn(async () => ({ results: ROWS }));
  return { run, all, db: { prepare: () => ({ bind: () => ({ all, run }) }) } as unknown as D1Database };
};
afterEach(() => vi.unstubAllGlobals());

it('covers the last complete week, Monday to Sunday', () => {
  expect(lastWeek(new Date('2026-12-21T07:00:00Z'))).toBe('2026-12-14');
  expect(lastWeek(new Date('2026-12-27T07:00:00Z'))).toBe('2026-12-14');
  expect(lastWeek(new Date('2027-01-04T07:00:00Z'))).toBe('2026-12-28');
});
it('puts what Soul could not answer first and compares with the week before', () => {
  const { subject, html } = buildReport(ROWS, '2026-12-14');
  expect(subject).toBe('Soul: 10 preguntas (14 dic – 20 dic)');
  expect(html).toContain('La semana anterior hubo 4');
  expect(html.indexOf('salario: 3')).toBeLessThan(html.indexOf('Magma: 5'));
  expect(html).toContain('Además, 2 sin relación');
});
it('says so when nobody asked', () => expect(buildReport([], '2026-12-14').subject).toContain('ninguna pregunta'));
it('fails loudly without secrets or if Resend rejects it', async () => {
  const fetch = vi.fn().mockResolvedValue(new Response('', { status: 422 }));
  vi.stubGlobal('fetch', fetch);
  await expect(sendWeeklyReport(fakeDb().db, {})).rejects.toThrow('secrets');
  expect(fetch).not.toHaveBeenCalled();
  await expect(sendWeeklyReport(fakeDb().db, SECRETS)).rejects.toThrow('Resend');
});
it('the Monday run only sends, to the owner; the nightly run only deletes', async () => {
  const fetch = vi.fn().mockResolvedValue(new Response('{}'));
  vi.stubGlobal('fetch', fetch);
  const go = async (cron: string) => {
    const fake = fakeDb();
    await worker.scheduled({ cron } as ScheduledController, { SOUL_DB: fake.db, ...SECRETS });
    return fake;
  };
  expect((await go('15 3 * * *')).run).toHaveBeenCalledOnce();
  expect(fetch).not.toHaveBeenCalled();
  expect((await go(REPORT_CRON)).run).not.toHaveBeenCalled();
  expect(JSON.parse(fetch.mock.calls[0][1].body).to).toBe('owner@example.com');
});
it('the schedule in wrangler.toml matches the code', async () => {
  const { readFileSync } = await import('node:fs');
  expect(readFileSync('wrangler.toml', 'utf8')).toContain(`"${REPORT_CRON}"`);
});
