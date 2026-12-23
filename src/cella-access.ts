/// <reference types="@cloudflare/workers-types" />

/**
 * Access flow for the private Cella Medical case study.
 *
 *  1. A visitor submits their email           POST /api/cella/request
 *  2. The owner gets an email with a button   GET  /api/cella/approve?t=…  (confirmation page, no side effects)
 *  3. Pressing it sends the visitor the link  POST /api/cella/approve
 *  4. The visitor types the password          POST /api/cella/unlock  → HttpOnly session cookie
 *  5. The page asks whether it may render     GET  /api/cella/session
 *
 * The public site is served from another origin (GitHub Pages), so /request accepts calls from it (CORS);
 * the approval link, the password gate and the session cookie all live on this Worker's own origin.
 *
 * Secrets (wrangler secret put …): RESEND_API_KEY, OWNER_EMAIL, FROM_EMAIL, ACCESS_SECRET, CELLA_PASSWORD
 */

export interface CellaEnv {
  RESEND_API_KEY?: string;
  OWNER_EMAIL?: string;
  FROM_EMAIL?: string;
  ACCESS_SECRET?: string;
  CELLA_PASSWORD?: string;
}

type Lang = 'en' | 'es';

const APPROVAL_TTL = 7 * 24 * 3600 * 1000;
const SESSION_TTL = 30 * 24 * 3600 * 1000;
const COOKIE = 'cella_access';
const PROTECTED_PATH = '/project/cella-medical';
const enc = new TextEncoder();

/** The site is a static host on another origin, so the request form calls this Worker cross-origin. */
const ALLOWED_ORIGINS = ['https://mefaltaunpixel.es', 'https://www.mefaltaunpixel.es'];
const corsHeaders = (request: Request): Record<string, string> => {
  const origin = request.headers.get('Origin');
  return origin && ALLOWED_ORIGINS.includes(origin) ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {};
};

const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers },
  });

const html = (body: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Cella access</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:440px;margin:15vh auto;padding:0 24px;color:#121212}button{font:inherit;padding:12px 20px;border:0;border-radius:999px;background:#121212;color:#fff;cursor:pointer}p{color:#3d3d3d}</style></head><body>${body}</body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
  );

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const b64u = (bytes: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64u = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

const hmacKey = (secret: string, usage: KeyUsage[]) =>
  crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, usage);

async function sign(payload: object, secret: string): Promise<string> {
  const body = b64u(enc.encode(JSON.stringify(payload)));
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(secret, ['sign']), enc.encode(body));
  return `${body}.${b64u(sig)}`;
}

async function verify<T extends { x: number; k: string }>(token: string | null, kind: string, secret: string): Promise<T | null> {
  if (!token) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  try {
    const ok = await crypto.subtle.verify('HMAC', await hmacKey(secret, ['verify']), fromB64u(sig), enc.encode(body));
    if (!ok) return null;
    const data = JSON.parse(new TextDecoder().decode(fromB64u(body))) as T;
    return data.k === kind && data.x > Date.now() ? data : null;
  } catch {
    return null;
  }
}

/** Compares digests, so the comparison takes the same time whatever the input. */
async function safeEqual(a: string, b: string) {
  const [x, y] = await Promise.all([a, b].map(async (v) => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(v)))));
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

export async function sendEmail(env: CellaEnv, msg: { to: string; subject: string; html: string; replyTo?: string }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.FROM_EMAIL, to: msg.to, subject: msg.subject, html: msg.html, reply_to: msg.replyTo }),
  });
  return res.ok;
}

const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;
const configured = (env: CellaEnv) =>
  Boolean(env.RESEND_API_KEY && env.OWNER_EMAIL && env.FROM_EMAIL && env.ACCESS_SECRET && env.CELLA_PASSWORD);

/** Same-origin calls are always fine; only the request form may come from the public site. */
function originAllowed(request: Request, url: URL, route: string) {
  const origin = request.headers.get('Origin');
  if (!origin || new URL(origin).host === url.host) return true;
  return route === '/api/cella/request' && ALLOWED_ORIGINS.includes(origin);
}

function accessEmail(lang: Lang, siteUrl: string, password: string) {
  const link = `${siteUrl}${PROTECTED_PATH}`;
  if (lang === 'es') {
    return {
      subject: 'Tu acceso al caso de estudio de Cella Medical Solutions',
      html: `<p>Hola,</p><p>Gracias por tu interés. Aquí tienes el acceso al caso de estudio privado:</p><p><a href="${link}">${link}</a></p><p>Contraseña: <strong>${esc(password)}</strong></p><p>— Álex Salmerón</p>`,
    };
  }
  return {
    subject: 'Your access to the Cella Medical Solutions case study',
    html: `<p>Hi,</p><p>Thanks for your interest. Here is your access to the private case study:</p><p><a href="${link}">${link}</a></p><p>Password: <strong>${esc(password)}</strong></p><p>— Álex Salmerón</p>`,
  };
}

export async function handleCellaApi(request: Request, env: CellaEnv, url: URL): Promise<Response> {
  const route = url.pathname.replace(/\/$/, '');
  const cors = corsHeaders(request);

  // Preflight for the cross-origin request form
  if (request.method === 'OPTIONS' && route === '/api/cella/request') {
    return new Response(null, {
      status: 204,
      headers: { ...cors, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' },
    });
  }

  if (!configured(env)) return json({ error: 'not_configured' }, 503, cors);
  const secret = env.ACCESS_SECRET!;
  const site = url.origin; // the Worker's own origin: links in the emails open the protected page here

  if (request.method === 'POST' && !originAllowed(request, url, route)) return json({ error: 'forbidden' }, 403);

  // 1 · request access
  if (route === '/api/cella/request' && request.method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { email?: string; lang?: string; company?: string };
    if (body.company) return json({ ok: true }, 200, cors); // honeypot: bots fill hidden fields
    const email = (body.email ?? '').trim().toLowerCase();
    if (!EMAIL_RE.test(email) || email.length > 254) return json({ error: 'invalid_email' }, 400, cors);
    const lang: Lang = body.lang === 'es' ? 'es' : 'en';

    const token = await sign({ k: 'approve', e: email, l: lang, x: Date.now() + APPROVAL_TTL }, secret);
    const approve = `${site}/api/cella/approve?t=${encodeURIComponent(token)}`;
    const sent = await sendEmail(env, {
      to: env.OWNER_EMAIL!,
      replyTo: email,
      subject: `Cella Medical access request: ${email}`,
      html: `<p><strong>${esc(email)}</strong> has requested access to the Cella Medical case study (${lang.toUpperCase()}).</p><p><a href="${approve}">Review and send access</a></p><p>The link expires in 7 days. Replying to this email writes to the requester.</p>`,
    });
    return sent ? json({ ok: true }, 200, cors) : json({ error: 'send_failed' }, 502, cors);
  }

  // 2/3 · owner approves. GET only shows a button, so link scanners cannot trigger the send.
  if (route === '/api/cella/approve') {
    const token = request.method === 'POST' ? String((await request.formData()).get('t') ?? '') : url.searchParams.get('t');
    const data = await verify<{ k: string; x: number; e: string; l: Lang }>(token, 'approve', secret);
    if (!data) return html('<h1>Link expired or invalid</h1><p>Ask the visitor to request access again.</p>', 400);

    if (request.method === 'GET') {
      return html(`<h1>Send access?</h1><p>Recipient: <strong>${esc(data.e)}</strong></p><form method="post"><input type="hidden" name="t" value="${esc(token!)}"><button>Send access</button></form>`);
    }
    const mail = accessEmail(data.l, site, env.CELLA_PASSWORD!);
    const sent = await sendEmail(env, { to: data.e, ...mail });
    return sent ? html(`<h1>Access sent</h1><p>${esc(data.e)} now has the link and password.</p>`) : html('<h1>Could not send the email</h1><p>Check the Resend configuration and try again.</p>', 502);
  }

  // 4 · visitor enters the password
  if (route === '/api/cella/unlock' && request.method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { password?: string };
    const ok = await safeEqual(String(body.password ?? ''), env.CELLA_PASSWORD!);
    if (!ok) {
      await new Promise((r) => setTimeout(r, 600)); // slows down guessing
      return json({ error: 'wrong_password' }, 401);
    }
    const session = await sign({ k: 'session', x: Date.now() + SESSION_TTL }, secret);
    return json({ ok: true }, 200, {
      'Set-Cookie': `${COOKIE}=${session}; Path=/; Max-Age=${SESSION_TTL / 1000}; HttpOnly; Secure; SameSite=Lax`,
    });
  }

  // 5 · does the visitor hold a valid session?
  if (route === '/api/cella/session' && request.method === 'GET') {
    const cookie = /(?:^|;\s*)cella_access=([^;]+)/.exec(request.headers.get('Cookie') ?? '')?.[1] ?? null;
    return json({ ok: Boolean(await verify(cookie, 'session', secret)) });
  }

  return json({ error: 'not_found' }, 404);
}
