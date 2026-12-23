import { describe, it, expect, vi, afterEach } from 'vitest';
import { handleSoulApi, parseMessages, rateLimited, sseToText, buildSystemPrompt } from '../soul-ai';
import { retrieveSoulFacts } from '../data/soul-knowledge';
import { askSoul } from '../soulClient';

const sse = (...pieces: string[]) =>
  new ReadableStream<Uint8Array>({
    start(c) {
      const enc = new TextEncoder();
      for (const p of pieces) c.enqueue(enc.encode(`data: ${JSON.stringify({ response: p })}\n\n`));
      c.enqueue(enc.encode('data: [DONE]\n\n'));
      c.close();
    },
  });

const post = (body: unknown, headers: Record<string, string> = {}) =>
  new Request('https://mefaltaunpixel.es/api/soul/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': `t-${Math.random()}`, ...headers },
    body: JSON.stringify(body),
  });
const call = (req: Request, env = {}) => handleSoulApi(req, env, new URL(req.url));

describe('parseMessages', () => {
  it('keeps the last turns, trims and caps length', () => {
    const many = Array.from({ length: 10 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: `m${i}` }));
    many.push({ role: 'user', content: 'x'.repeat(2000) });
    const out = parseMessages({ messages: many })!;
    expect(out.length).toBe(6);
    expect(out[out.length - 1].content.length).toBe(600);
  });
  it('rejects bad shapes, system roles and a trailing assistant turn', () => {
    expect(parseMessages(null)).toBeNull();
    expect(parseMessages({ messages: [{ role: 'system', content: 'x' }] })).toBeNull();
    expect(parseMessages({ messages: [{ role: 'user', content: 'a' }, { role: 'assistant', content: 'b' }] })).toBeNull();
  });
});

describe('rateLimited', () => {
  it('allows 10 per minute per client, then blocks, then recovers', () => {
    const t = 1_000_000;
    for (let i = 0; i < 10; i++) expect(rateLimited('a', t + i)).toBe(false);
    expect(rateLimited('a', t + 11)).toBe(true);
    expect(rateLimited('b', t + 11)).toBe(false);
    expect(rateLimited('a', t + 61_000)).toBe(false);
  });
});

describe('sseToText', () => {
  it('turns SSE frames into plain text, even when a frame is split across chunks', async () => {
    const enc = new TextEncoder();
    const src = new ReadableStream<Uint8Array>({
      start(c) {
        c.enqueue(enc.encode('data: {"response":"Ho'));
        c.enqueue(enc.encode('la"}\n\ndata: {"response":" mundo"}\n\ndata: [DONE]\n\n'));
        c.close();
      },
    });
    expect(await new Response(sseToText(src)).text()).toBe('Hola mundo');
  });
});

describe('handleSoulApi', () => {
  it('streams the model answer and sends the grounded system prompt', async () => {
    const run = vi.fn().mockResolvedValue(sse('Hola', ' Soul'));
    const res = await call(post({ messages: [{ role: 'user', content: '¿Qué es Magma?' }], lang: 'es' }), { AI: { run } });
    expect(res.status).toBe(200);
    expect(await res.text()).toBe('Hola Soul');
    const input = run.mock.calls[0][1];
    expect(input.stream).toBe(true);
    expect(input.messages[0].role).toBe('system');
    expect(input.messages[0].content).toContain('Magma');
    expect(input.messages[input.messages.length - 1]).toEqual({ role: 'user', content: '¿Qué es Magma?' });
  });
  it('is unavailable without the AI binding, and refuses foreign origins and bad input', async () => {
    expect((await call(post({ messages: [{ role: 'user', content: 'hi' }] }))).status).toBe(503);
    expect((await call(post({ messages: [{ role: 'user', content: 'hi' }] }, { Origin: 'https://evil.example' }), { AI: { run: vi.fn() } })).status).toBe(403);
    expect((await call(post({ nope: 1 }), { AI: { run: vi.fn() } })).status).toBe(400);
  });
  it('maps a model failure to 502 so the client can fall back', async () => {
    const run = vi.fn().mockRejectedValue(new Error('boom'));
    expect((await call(post({ messages: [{ role: 'user', content: 'hi' }] }), { AI: { run } })).status).toBe(502);
  });
  it('answers the CORS preflight only for the public site', async () => {
    const req = new Request('https://x.workers.dev/api/soul/chat', { method: 'OPTIONS', headers: { Origin: 'https://mefaltaunpixel.es' } });
    const res = await call(req);
    expect(res.status).toBe(204);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://mefaltaunpixel.es');
  });
});

describe('grounding', () => {
  it('retrieves facts for a question and puts rules in the prompt', () => {
    expect(retrieveSoulFacts('¿Dónde trabaja Álex?', 'es').length).toBeGreaterThan(0);
    const prompt = buildSystemPrompt('en', ['A fact']);
    expect(prompt).toContain('Never invent');
    expect(prompt).toContain('- A fact');
  });
});

describe('askSoul', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('streams from the Worker', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(sse('Hi', ' there').pipeThrough(new TransformStream()), { status: 200 })));
    // the mock returns SSE bytes; the client treats the body as text, so assert on non-empty streamed text
    const seen: string[] = [];
    const out = await askSoul([{ role: 'user', content: 'hi' }], 'en', (t) => seen.push(t), new AbortController().signal);
    expect(out).toContain('Hi');
    expect(seen.length).toBeGreaterThan(0);
  });
  it('falls back to the written answers when the Worker is unavailable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 503 })));
    const out = await askSoul([{ role: 'user', content: 'hola' }], 'es', () => {}, new AbortController().signal);
    expect(out).toBeTruthy();
  });
  it('returns null when aborted', async () => {
    const ctrl = new AbortController();
    vi.stubGlobal('fetch', vi.fn().mockImplementation(() => { ctrl.abort(); return Promise.reject(new DOMException('x', 'AbortError')); }));
    expect(await askSoul([{ role: 'user', content: 'hi' }], 'en', () => {}, ctrl.signal)).toBeNull();
  });
});
