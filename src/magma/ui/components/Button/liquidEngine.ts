/**
 * Liquid Button: the three interactions (flood, hold, feedback), ported from the reference (button-reference.html):
 * same formulas, same constants, same curves. The only change is that the geometry follows the real size of
 * the button instead of a fixed 210 x 48. They draw straight into the SVG, so nothing re-renders per frame.
 */
import type { LiquidOutcome, LiquidPhysics } from './LiquidButton.defaults'

export interface LiquidCfg extends LiquidPhysics {
  semantic: boolean
  autoReset: boolean
  percentage: boolean
  accent: boolean
  slow: boolean
  outcome: LiquidOutcome
}

export interface LiquidLabels {
  idle: string
  /** While running; `{n}` is the percentage. */
  busy: string
  /** While running, with the percentage off. */
  busyPlain: string
  done: string
  failed: string
}

export interface LiquidSurface {
  button: HTMLButtonElement
  fluid: SVGPathElement
  mask: SVGPathElement
  feedback: SVGPathElement
  light: HTMLElement
  dark: HTMLElement
  status: HTMLElement
}

export interface LiquidCtx {
  surface: LiquidSurface
  cfg: () => LiquidCfg
  labels: LiquidLabels
  size: () => { W: number; H: number }
  onComplete?: (result: LiquidOutcome) => void
}

export interface LiquidController {
  redraw: () => void
  dispose: () => void
}

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const smooth = (t: number) => { t = clamp(t); return t * t * (3 - 2 * t) }

// Colours are CSS variables of the button, so every variant and theme gets its own.
const FLUID = 'var(--lq-fluid)'
const ACCENT = 'var(--lq-accent)'
const OK = 'var(--lq-ok)'
const ERR = 'var(--lq-err)'
const INV = 'var(--lq-inv)'
const INK = 'var(--lq-ink)'

const ICONS = {
  check: '<path d="m5 12 4 4L19 6"/>',
  error: '<path d="m6 6 12 12M18 6 6 18"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
}
type Icon = keyof typeof ICONS

/** Smooth path through the points (Catmull-Rom as cubic Béziers). */
function curve(pts: number[][]) {
  let d = `M${pts[0].join(' ')}`
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)]
    d += ` C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c.join(' ')}`
  }
  return d
}

/** A row of coupled springs: the surface of the liquid. */
function engine(n: number, initial: number, tension: () => number) {
  const a = Array.from({ length: n + 1 }, () => ({ x: initial, v: 0 }))
  return {
    a,
    snap(x: number) { a.forEach((o) => { o.x = x; o.v = 0 }) },
    step(dt: number, target: (u: number) => number, k: number, d: number) {
      const forces = a.map((o, i) => k * (target(i / n) - o.x) + (250 + tension() * 12) * (a[Math.max(0, i - 1)].x + a[Math.min(n, i + 1)].x - 2 * o.x) - d * o.v)
      a.forEach((o, i) => { o.v += forces[i] * dt; o.x += o.v * dt })
    },
  }
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function makeUi(s: LiquidSurface) {
  let prev = ''
  return {
    text(label: string, icon?: Icon) {
      const key = `${icon ?? ''}|${label}`
      if (key === prev) return
      prev = key
      for (const el of [s.light, s.dark]) {
        el.innerHTML = icon ? `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon]}</svg>` : ''
        const span = document.createElement('span')
        span.textContent = label
        el.appendChild(span)
      }
      s.button.setAttribute('aria-label', label)
    },
    say(text: string) { s.status.textContent = text },
    draw(d: string) {
      s.fluid.setAttribute('d', d)
      s.mask.setAttribute('d', d)
      s.dark.style.clipPath = d ? `path('${d}')` : 'inset(100%)'
    },
    /** `fluid` is the colour of the liquid, `ink` the colour of the label where the liquid covers it. */
    fill(fluid: string, ink: string) { s.fluid.style.fill = fluid; s.button.style.setProperty('--lq-dark', ink) },
    wave(d: string) { s.feedback.setAttribute('d', d) },
    waveFill(color: string) { s.feedback.style.fill = color; s.button.style.setProperty('--lq-dark', INK) },
    clear() { s.feedback.setAttribute('d', '') },
    busy(on: boolean) { s.button.setAttribute('aria-busy', String(on)) },
  }
}

/** 01 · Liquid Flood: progress rising from the bottom edge, then a green (or red) wave. */
export function createFlood(ctx: LiquidCtx): LiquidController {
  const ui = makeUi(ctx.surface)
  const b = ctx.surface.button
  const e = engine(80, 0, () => ctx.cfg().tension)
  const reduced = reducedMotion()
  const { labels } = ctx
  let frame = 0, timer = 0, state: 'idle' | 'loading' | 'success' | 'error' = 'idle', p = 0, t = 0, last = 0, ft = 0
  const sc = () => (ctx.cfg().slow ? 3 : 1)

  const draw = () => {
    const { W, H } = ctx.size()
    ui.draw(curve(e.a.map((o, i) => [i / 80 * W, H - clamp(o.x, 0, H + 2)])) + ` L${W} ${H + 2} L0 ${H + 2}Z`)
  }
  function reset() {
    cancelAnimationFrame(frame); clearTimeout(timer)
    state = 'idle'; p = t = ft = 0
    e.snap(0); ui.clear()
    const c = ctx.cfg()
    ui.fill(c.accent ? ACCENT : FLUID, c.accent ? INK : INV)
    ui.busy(false); ui.text(labels.idle); ui.say(labels.idle)
    draw()
  }
  function finish() {
    const c = ctx.cfg()
    state = c.outcome
    ui.busy(false)
    ui.text(state === 'success' ? labels.done : labels.failed, state === 'success' ? 'check' : 'error')
    ui.say(state === 'success' ? labels.done : labels.failed)
    ctx.onComplete?.(state)
    if (state === 'success' && c.autoReset) timer = window.setTimeout(reset, 2200)
  }
  function wave(now: number) {
    const c = ctx.cfg()
    const { H } = ctx.size()
    const { W } = ctx.size()
    const k = H / 48
    ft += Math.min(0.04, (now - last) / 1000) / sc()
    last = now
    const z = reduced ? 1 : clamp(ft / (c.transition / 1000))
    const x = -30 + smooth(z) * (W + 60)
    const a = 15 * Math.sin(Math.PI * z)
    ui.wave(`M-40 ${-4 * k} L${x - a} ${-4 * k} C${x + a * 1.6} ${9 * k} ${x - a * 1.4} ${23 * k} ${x + a} ${34 * k} Q${x + a * 1.6} ${45 * k} ${x + a * 0.6} ${52 * k} L-40 ${52 * k}Z`)
    if (z < 1) frame = requestAnimationFrame(wave)
    else finish()
  }
  function tick(now: number) {
    const c = ctx.cfg()
    const { H } = ctx.size()
    const dt = Math.min(0.04, (now - last) / 1000) / sc()
    last = now
    t += dt
    const limit = c.outcome === 'error' ? 0.67 : 1
    p = Math.min(limit, t / c.duration)
    const front = smooth(p / (c.spread / 100)) * 1.18
    if (reduced) e.snap(H * p)
    else {
      const n = Math.max(1, Math.ceil(dt / 0.004))
      for (let j = 0; j < n; j++) {
        e.step(dt / n, (u) => {
          const wet = smooth((front - u) / 0.18)
          const env = Math.sin(Math.PI * p) * wet
          return H * p * wet + c.amplitude * Math.exp(-((u - front + 0.13) ** 2) / 0.022) * env + c.amplitude * 0.32 * Math.sin(u * 9 - t * 5.5) * env
        }, 160, 9 + c.viscosity * 0.23)
      }
    }
    draw()
    ui.text(c.percentage ? labels.busy.replace('{n}', String(Math.floor(p * 100))) : labels.busyPlain)
    if (t < c.duration * limit + 0.35) { frame = requestAnimationFrame(tick); return }
    if (limit === 1) { e.snap(H + 1); draw() }
    if (!c.semantic) { finish(); return }
    ui.waveFill(limit === 1 ? OK : ERR)
    ft = 0
    frame = requestAnimationFrame(wave)
  }
  const onClick = () => {
    if (state === 'loading') return
    if (state === 'success') { reset(); return }
    reset()
    state = 'loading'
    ui.busy(true)
    ui.say(labels.busyPlain)
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }
  b.addEventListener('click', onClick)
  reset()
  return { redraw: draw, dispose() { cancelAnimationFrame(frame); clearTimeout(timer); b.removeEventListener('click', onClick) } }
}

/** 02 · Liquid Hold: press and hold to confirm. The fill runs across and falls back like a liquid if released. */
export function createHold(ctx: LiquidCtx): LiquidController {
  const ui = makeUi(ctx.surface)
  const b = ctx.surface.button
  const e = engine(40, -2, () => ctx.cfg().tension)
  const reduced = reducedMotion()
  const { labels } = ctx
  let frame = 0, timer = 0, holding = false, done = false, p = 0, last = 0, t = 0
  const sc = () => (ctx.cfg().slow ? 3 : 1)

  const draw = () => {
    const { H } = ctx.size()
    const d = curve(e.a.map((o, i) => [o.x, i / 40 * H]))
    ui.draw(`M-30 0 L${e.a[0].x} 0 ${d.slice(d.indexOf(' C'))} L-30 ${H}Z`)
  }
  function reset() {
    cancelAnimationFrame(frame); clearTimeout(timer)
    frame = 0; holding = done = false; p = t = 0
    e.snap(-2)
    const c = ctx.cfg()
    ui.fill(c.semantic ? ERR : FLUID, c.semantic ? INK : INV)
    ui.text(labels.idle, 'trash'); ui.say(labels.idle)
    draw()
  }
  function tick(now: number) {
    const c = ctx.cfg()
    const { W } = ctx.size()
    const dt = Math.min(0.04, (now - last) / 1000) / sc()
    last = now
    t += dt
    if (!done) p = clamp(p + (holding ? dt / (c.holdDuration / 1000) : -dt / (c.retract / 1000)))
    const base = -2 + (W + 4) * p
    if (reduced) e.snap(base)
    else {
      const n = Math.max(1, Math.ceil(dt / 0.004))
      for (let j = 0; j < n; j++) {
        e.step(dt / n, (u) => base + c.holdAmplitude * Math.sin(Math.PI * p) * (Math.sin(Math.PI * u) * 0.85 + Math.sin(u * Math.PI * 2 - t * 6) * 0.22) * (holding ? 1 : -0.7), 240, 12 + c.viscosity * 0.23)
      }
    }
    if (p >= 1 && !done) {
      done = true; holding = false
      e.snap(W + 2)
      ui.text(labels.done, 'check'); ui.say(labels.done)
      ctx.onComplete?.('success')
      if (c.autoReset) timer = window.setTimeout(reset, 2400)
    }
    draw()
    if (holding || (!done && p > 0) || e.a.some((o) => Math.abs(o.x - base) > 0.1 || Math.abs(o.v) > 0.2)) frame = requestAnimationFrame(tick)
    else { frame = 0; e.snap(base); draw() }
  }
  const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick) } }
  const start = () => {
    if (done) { reset(); return }
    if (holding) return
    p = 0; holding = true
    ui.say(labels.busyPlain)
    wake()
  }
  const release = () => {
    if (!holding) return
    holding = false; p = 0
    ui.say(labels.idle)
    wake()
  }
  const down = (ev: PointerEvent) => { if (ev.button === 0) { b.setPointerCapture(ev.pointerId); start() } }
  const keydown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape') release()
    if ([' ', 'Enter'].includes(ev.key)) { ev.preventDefault(); if (!ev.repeat) start() }
  }
  const keyup = (ev: KeyboardEvent) => { if ([' ', 'Enter'].includes(ev.key)) { ev.preventDefault(); release() } }
  const ends = ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']
  b.addEventListener('pointerdown', down)
  ends.forEach((n) => b.addEventListener(n, release))
  b.addEventListener('keydown', keydown)
  b.addEventListener('keyup', keyup)
  reset()
  return {
    redraw: draw,
    dispose() {
      cancelAnimationFrame(frame); clearTimeout(timer)
      b.removeEventListener('pointerdown', down)
      ends.forEach((n) => b.removeEventListener(n, release))
      b.removeEventListener('keydown', keydown)
      b.removeEventListener('keyup', keyup)
    },
  }
}

/** 03 · Liquid Feedback: the liquid grows from the point that was pressed. For instant actions. */
export function createFeedback(ctx: LiquidCtx): LiquidController {
  const ui = makeUi(ctx.surface)
  const b = ctx.surface.button
  const reduced = reducedMotion()
  const { labels } = ctx
  let frame = 0, timer = 0, p = 0, v = 0, target = 0, last = 0, t = 0, origin = 0, done = false
  const sc = () => (ctx.cfg().slow ? 3 : 1)

  const draw = () => {
    const { W, H } = ctx.size()
    const c = ctx.cfg()
    const z = clamp(p)
    const a = c.amplitude * Math.sin(Math.PI * z)
    const r = (Math.max(origin, W - origin) + 25) * z
    const top = H - H * (0.15 + 0.95 * z)
    const wave = a * Math.sin(t * 7)
    const l = origin - r, R = origin + r
    const k = H / 48
    ui.draw(z < 0.0001 ? '' : z >= 0.995 ? `M-2 -2H${W + 2}V${H + 2}H-2Z` : `M${l - a} ${H + 4} C${l - a * 1.5} ${40 * k} ${l} ${top + wave} ${origin - r * 0.5} ${top + wave * 0.5} C${origin - r * 0.2} ${top - wave} ${origin + r * 0.2} ${top + wave} ${origin + r * 0.5} ${top - wave * 0.5} C${R} ${top - wave} ${R + a * 1.5} ${40 * k} ${R + a} ${H + 4}Z`)
  }
  function tick(now: number) {
    const c = ctx.cfg()
    const dt = Math.min(0.04, (now - last) / 1000) / sc()
    last = now
    t += dt
    const k = (5 / (c.transition / 1000)) ** 2
    const d = 2 * Math.sqrt(k) * (0.75 + c.viscosity * 0.005)
    const n = Math.max(1, Math.ceil(dt / 0.004))
    for (let j = 0; j < n; j++) { v += (k * (target - p) - d * v) * dt / n; p += v * dt / n }
    if (reduced) { p = target; v = 0 }
    draw()
    if (Math.abs(target - p) > 0.002 || Math.abs(v) > 0.015) frame = requestAnimationFrame(tick)
    else { p = target; v = 0; frame = 0; draw() }
  }
  const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick) } }
  function reset() {
    cancelAnimationFrame(frame); clearTimeout(timer)
    frame = 0; p = v = target = t = 0; done = false
    const c = ctx.cfg()
    ui.clear()
    ui.fill(c.semantic ? OK : FLUID, c.semantic ? INK : INV)
    ui.text(labels.idle, 'copy'); ui.say(labels.idle)
    draw()
  }
  const onClick = (ev: MouseEvent) => {
    if (done) { reset(); return }
    done = true
    const { W } = ctx.size()
    origin = ev.detail ? clamp((ev.clientX - b.getBoundingClientRect().left) / b.clientWidth) * W : W / 2
    ui.text(labels.done, 'check'); ui.say(labels.done)
    ctx.onComplete?.('success')
    target = 1
    wake()
    if (ctx.cfg().autoReset) {
      timer = window.setTimeout(() => { done = false; target = 0; ui.text(labels.idle, 'copy'); ui.say(labels.idle); wake() }, 2000)
    }
  }
  b.addEventListener('click', onClick)
  reset()
  return { redraw: draw, dispose() { cancelAnimationFrame(frame); clearTimeout(timer); b.removeEventListener('click', onClick) } }
}

export const CONTROLLERS = { flood: createFlood, hold: createHold, feedback: createFeedback }
