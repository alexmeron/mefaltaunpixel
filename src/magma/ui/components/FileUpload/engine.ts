/**
 * Magma File Upload engine. A one-to-one port of the reference: physics, curves, timings and proportions are
 * the reference's. It drives the DOM imperatively (a 60 fps SVG surface per row), and React owns only the shell.
 * Uploads are simulated locally; no file ever leaves the browser.
 */

export interface UploadFile { name: string; size: number }
export type SeedState = 'done' | 'uploading' | 'failed'
export interface SeedItem { file: UploadFile; state: SeedState; progress?: number }

export interface Physics { amplitude: number; viscosity: number; stiffness: number; damping: number; mass: number; velocityRef: number }
export const UPLOAD_PHYSICS: Physics = { amplitude: 24, viscosity: 0.45, stiffness: 140, damping: 12, mass: 1.2, velocityRef: 1050 }

export interface UploadLabels {
  choose: string; dropTitle: string; browse: string; addMore: string
  failed: string; retrying: string; uploaded: string; removed: string; cancelled: string
  pause: string; resume: string; retry: string; retryBusy: string; complete: string; remove: string
  percent: (n: number) => string
}

export interface UploaderOptions {
  labels: UploadLabels
  /** Read every frame, so the playground can change them live. */
  physics: () => Physics
  /** Upload speed multiplier, read when a row is created. */
  speed: () => number
  /** Opens the drop zone fully at the start, even with rows, and folds it away after ~2 s. */
  expanded?: () => boolean
  cls: Record<string, string>
}

export interface UploaderElements {
  zone: HTMLButtonElement; input: HTMLInputElement; list: HTMLElement
  svg: SVGSVGElement; fluid: SVGPathElement; clip: SVGPathElement; content: SVGGElement; inverse: SVGGElement
}

export interface UploaderHandle {
  add: (files: UploadFile[], failFirst?: boolean) => void
  /** Adds a row directly, without the drop-zone ripple. */
  addQuiet: (file: UploadFile, failFirst?: boolean) => void
  seed: (items: SeedItem[]) => void
  reset: () => void
  destroy: () => void
}

type Pt = [number, number]
interface Motor { filtered: number; disp: number; vel: number; trail: number; trailVel: number; b: number; t: number; s: number }
interface Slot { track: HTMLElement; anim: Animation | null; current: string; pending: { v: string; dir: number } | null }
interface Surf { x: number; v: number }
type Mode = 'upload' | 'paused' | 'flooding' | 'failed' | 'retry-draining' | 'reloading' | 'complete-wait' | 'confirm' | 'done' | 'deleting' | 'placeholder' | 'smoke' | 'collapse'
interface Row {
  el: HTMLElement; file: UploadFile; svg: SVGSVGElement; fill: SVGPathElement; name: HTMLElement; size: HTMLElement
  percent: HTMLElement; control: HTMLButtonElement; trash: HTMLButtonElement; confirm: HTMLElement; slots: Slot[]
  p: number; prevP: number; number: number; motor: Motor; mode: Mode; elapsed: number; startedAt: number; duration: number
  failAt: number | null; approvedGray: boolean; w: number; h: number
  nodes?: Surf[]; failProgress?: number; stageStart?: number; deleteFrom?: number; removedComplete?: boolean; placeholder?: HTMLElement
}
interface Job { files: UploadFile[]; failFirst: boolean; at: number; t?: number; weight?: number; initial?: number[]; created?: number; end?: number }
interface Spring { p: number; v: number }

const clamp = (v: number, l = 0, h = 1) => Math.max(l, Math.min(h, v))
const ease = (v: number) => { v = clamp(v); return v * v * (3 - 2 * v) }
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const gauss = (x: number, c: number, w: number) => Math.exp(-(((x - c) / w) ** 2))

const ICONS = {
  pause: 'M9 5V19M15 5V19',
  play: 'M8 5L19 12L8 19Z',
  retry: 'M20 4v6h-6M20 10a8 8 0 1 0 .1 5',
  check: 'M5 12l4 4L19 6',
  trash: 'M3.5 6.5H20.5M9 6.5V4.5Q9 3 10.5 3H13.5Q15 3 15 4.5V6.5M5.5 7L6.5 19Q6.6 21 8.5 21H15.5Q17.4 21 17.5 19L18.5 7M10 10V17M14 10V17',
}
const icon = (n: keyof typeof ICONS) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`
const formatSize = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1000))} KB`)

function curve(pts: Pt[], monotone = false) {
  let d = `M${pts[0].join(' ')}`
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)]
    let y1 = b[1] + (c[1] - a[1]) / 6, y2 = c[1] - (e[1] - b[1]) / 6
    if (monotone) { y1 = clamp(y1, Math.min(b[1], c[1]), Math.max(b[1], c[1])); y2 = clamp(y2, Math.min(b[1], c[1]), Math.max(b[1], c[1])) }
    d += ` C${b[0] + (c[0] - a[0]) / 6} ${y1} ${c[0] - (e[0] - b[0]) / 6} ${y2} ${c.join(' ')}`
  }
  return d
}
function edgeCurve(pts: Pt[]) {
  let d = `M${pts[0].join(' ')}`
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)]
    const c1: Pt = i === 0 ? [b[0] + (c[0] - b[0]) * 0.65, b[1]] : [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6]
    const c2: Pt = i === pts.length - 2 ? [c[0] + (b[0] - c[0]) * 0.65, c[1]] : [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6]
    d += ` C${c1.join(' ')} ${c2.join(' ')} ${c.join(' ')}`
  }
  return d
}
const tail = (d: string) => d.slice(d.indexOf(' C'))
const full = (w: number, h: number) => `M0 0H${w}V${h}H0Z`
const grayOffsets = [-13, -3, 1, 7, 0]
const grayLevels = [0, 0.18, 0.48, 0.8, 1]
const STEP = 1 / 240
const makeMotor = (): Motor => ({ filtered: 0, disp: 0, vel: 0, trail: 0, trailVel: 0, b: 0, t: 0, s: 0 })

const N = 100, flowSpeed = 0.83, floodTime = 1.72
const ZN = 45

export function createUploader(el: UploaderElements, opts: UploaderOptions): UploaderHandle {
  const { zone, input, list, svg: zsvg, fluid: zpath, clip: zclip, content: zc, inverse: zi } = el
  const { labels, cls } = opts
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const rows = new Map<HTMLElement, Row>()
  /** The zone starts open and folds away a couple of seconds later. */
  let holdUntil = 0, held = false
  let raf = 0, last = 0, dragging = false, hover = false, dragDepth = 0, active: Job | null = null, jobs: Job[] = [], idle = 0, destroyed = false

  const ro = new ResizeObserver((entries) => {
    for (const e of entries) {
      const s = rows.get(e.target as HTMLElement)
      if (s) { measure(s); if (s.mode === 'failed' || s.mode === 'done') s.fill.setAttribute('d', full(s.w, s.h)); else wake() }
    }
  })

  function motor(m: Motor, v: number, dt: number) {
    const P = opts.physics()
    if (reduced) return
    const A = P.amplitude, target = A * Math.tanh(v / P.velocityRef), tau = 0.008 + P.viscosity * 0.075
    m.filtered += (target - m.filtered) * (1 - Math.exp(-dt / tau))
    const n = Math.max(1, Math.ceil(dt / STEP)), h = dt / n
    for (let i = 0; i < n; i++) {
      m.vel += ((P.stiffness * (m.filtered - m.disp) - P.damping * m.vel) / P.mass) * h
      m.disp += m.vel * h
      m.trailVel += ((P.stiffness * 0.55 * (m.disp - m.trail) - P.damping * 0.7 * m.trailVel) / P.mass) * h
      m.trail += m.trailVel * h
    }
    m.b = clamp(m.disp, -A * 1.3, A * 1.3); m.t = clamp(m.trail, -A * 1.3, A * 1.3); m.s = clamp(m.vel * STEP, -A * 0.8, A * 0.8)
  }
  function movingEdge(s: Row): Pt[] {
    const x = s.p * s.w, H = s.h, m = s.motor
    const energy = reduced ? 0 : Math.tanh(Math.abs(m.filtered) / 1.5) * ease(s.p / 0.045) * (1 - ease((s.p - 0.94) / 0.06))
    const phase = s.p * s.duration * 3.7 + (s.file.size % 1000003) * 0.000003
    const upper = energy * (2.5 * Math.sin(phase) + 1.15 * Math.sin(phase * 0.61 + 1.1))
    const lower = energy * (3.7 * Math.sin(phase * 0.83 - 1.05) + 0.85 * Math.sin(phase * 1.42 + 0.4))
    return [[x + upper * 0.18, 0], [x + m.b * 1.1 + m.s + upper, H / 3], [x + m.t * 1.2 - m.s * 0.8 + lower, (H * 2) / 3], [x + lower * 0.18, H]]
  }
  const approvedEdge = (s: Row): Pt[] => { const x = s.p * s.w, z = Math.min(1, x / 20); return grayOffsets.map((v, i) => [Math.max(0, x + v * z), s.h * grayLevels[i]]) }
  function paint(s: Row, dt: number, realDt: number) {
    const { w, h, p } = s
    if (!w || !h) return
    motor(s.motor, ((p - s.prevP) * w) / Math.max(0.001, realDt), dt); s.prevP = p
    if (p <= 0.00001) { s.fill.setAttribute('d', ''); return }
    if (p >= 0.99999) { s.fill.setAttribute('d', full(w, h)); return }
    const ordinary = movingEdge(s)
    let blend = s.approvedGray ? 1 : 0
    if (s.failAt !== null) blend = Math.max(blend, ease((s.p - (s.failAt - 0.1)) / 0.1))
    let edge = ordinary, d = curve(ordinary)
    if (blend > 0) {
      const desired = approvedEdge(s)
      edge = desired.map((v, i) => { const u = grayLevels[i] * 3, j = Math.min(2, Math.floor(u)), f = u - j; return [mix(mix(ordinary[j][0], ordinary[j + 1][0], f), v[0], blend), v[1]] as Pt })
      d = edgeCurve(edge)
    }
    s.fill.setAttribute('d', `M0 0H${edge[0][0]}${tail(d)} H0Z`)
  }

  // Rolling digits: independent tracks, cancellation-safe, latest queued value only.
  const digit = (v: string) => { const n = document.createElement('span'); n.className = cls.digit; n.textContent = v; return n }
  function settle(slot: Slot, v: string) {
    if (slot.anim) { slot.anim.onfinish = null; slot.anim.cancel(); slot.anim = null }
    slot.track.replaceChildren(digit(v)); slot.track.style.transform = 'translateY(0px)'; slot.current = v; slot.pending = null
  }
  function animateDigit(slot: Slot, v: string, dir: number) {
    if (slot.anim) { slot.pending = { v, dir }; return }
    if (slot.current === v) return
    if (reduced) { settle(slot, v); return }
    const old = slot.current
    slot.track.replaceChildren(...(dir >= 0 ? [digit(old), digit(v)] : [digit(v), digit(old)]))
    const anim = slot.track.animate([{ transform: `translateY(${dir >= 0 ? 0 : -19}px)` }, { transform: `translateY(${dir >= 0 ? -19 : 0}px)` }], { duration: 135, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' })
    slot.anim = anim
    anim.onfinish = () => { if (slot.anim !== anim) return; const next = slot.pending; settle(slot, v); if (next) animateDigit(slot, next.v, next.dir) }
  }
  function roll(s: Row, n: number, instant = false) {
    n = clamp(Math.floor(n), 0, 100)
    if (n === s.number && !instant) return
    const dir = n >= s.number ? 1 : -1, old = String(s.number).padStart(3, ' '), str = String(n).padStart(3, ' ')
    if (n === 100 && !instant) s.slots.forEach((v, i) => settle(v, old[i]))
    s.number = n; s.percent.setAttribute('aria-label', labels.percent(n))
    s.slots.forEach((v, i) => (instant ? settle(v, str[i]) : animateDigit(v, str[i], dir)))
  }
  function operate(s: Row, n: keyof typeof ICONS, label: string, disabled = false) { s.control.innerHTML = icon(n); s.control.setAttribute('aria-label', label); s.control.disabled = disabled }
  function measure(s: Row) {
    const w = s.el.clientWidth, h = s.el.clientHeight
    if (!w || !h) return
    if (s.nodes && s.h && s.h !== h) s.nodes.forEach((o) => { o.x *= h / s.h })
    s.w = w; s.h = h; s.svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
  }

  function createRow(file: UploadFile, wall: number, failOnce: boolean, animateIn = true): Row {
    const row = document.createElement('div')
    row.className = cls.row; row.dataset.tone = 'neutral'
    row.innerHTML = `<svg class="${cls.fluid}" preserveAspectRatio="none" aria-hidden="true"><path class="${cls.fill}"/></svg><span class="${cls.ext}"></span><div class="${cls.meta}"><div class="${cls.name}"></div><div class="${cls.size}" aria-live="polite"></div></div><div class="${cls.percent}"><span class="${cls.slot}"><span class="${cls.track}"></span></span><span class="${cls.slot}"><span class="${cls.track}"></span></span><span class="${cls.slot}"><span class="${cls.track}"></span></span><span aria-hidden="true">%</span></div><button type="button" class="${cls.icon} ${cls.operate}"></button><button type="button" class="${cls.icon} ${cls.trash}" aria-label="${labels.remove} ${file.name.replace(/"/g, '&quot;')}">${icon('trash')}</button><div class="${cls.confirm}">${labels.uploaded}</div>`
    const q = <T extends Element>(c: string) => row.querySelector<T>(`.${c}`)!
    const s: Row = {
      el: row, file, svg: q<SVGSVGElement>(cls.fluid), fill: q<SVGPathElement>(cls.fill), name: q(cls.name), size: q(cls.size), percent: q(cls.percent),
      control: q<HTMLButtonElement>(cls.operate), trash: q<HTMLButtonElement>(cls.trash), confirm: q(cls.confirm),
      slots: [...row.querySelectorAll<HTMLElement>(`.${cls.track}`)].map((track) => ({ track, anim: null, current: ' ', pending: null })),
      p: 0, prevP: 0, number: 0, motor: makeMotor(), mode: 'upload', elapsed: 0, startedAt: wall,
      duration: (4.7 + Math.min(1.7, file.size / 14000000)) / Math.max(0.1, opts.speed()), failAt: failOnce ? 0.64 : null, approvedGray: false, w: 0, h: 64,
    }
    q(cls.ext).textContent = (file.name.split('.').pop() || 'FILE').toUpperCase().slice(0, 5)
    s.name.textContent = file.name; s.name.title = file.name; s.size.textContent = formatSize(file.size)
    roll(s, 0, true); operate(s, 'pause', labels.pause)
    s.control.onclick = () => {
      const now = performance.now()
      if (s.mode === 'upload') { s.elapsed = s.p * s.duration; s.mode = 'paused'; operate(s, 'play', labels.resume) }
      else if (s.mode === 'paused') { s.mode = 'upload'; s.startedAt = now; operate(s, 'pause', labels.pause) }
      else if (s.mode === 'failed') retry(s, now)
      wake()
    }
    s.trash.onclick = () => removeRow(s, performance.now())
    // The countdown starts when the first row starts loading, not before.
    if (!held && opts.expanded?.()) { held = true; holdUntil = wall + 1800 }
    list.appendChild(row); rows.set(row, s); measure(s); ro.observe(row)
    if (animateIn && !reduced) row.animate([{ opacity: 0, transform: 'translateY(-5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 250, easing: 'cubic-bezier(.2,.8,.2,1)' })
    return s
  }

  // Failure surface: one shape morphs from the approved gray shoulder to a full red flood.
  const newNodes = (s: Row, h: number) => { s.nodes = Array.from({ length: N + 1 }, () => ({ x: h, v: 0 })) }
  function step(s: Row, dt: number, target: (u: number) => number) {
    const a = s.nodes!
    const forces = a.map((o, i) => 160 * (target(i / N) - o.x) + (250 + 65 * 12) * (a[Math.max(0, i - 1)].x + a[Math.min(N, i + 1)].x - 2 * o.x) - (9 + 34 * 0.23) * o.v)
    a.forEach((o, i) => { o.v += forces[i] * dt; o.x += o.v * dt; if (o.x < 0) { o.x = 0; o.v = Math.max(0, o.v) } })
  }
  function floodHeight(s: Row, u: number, t: number) {
    const H = s.h, p = s.failProgress!, slump = ease(t / 0.46) * (1 - ease((t - 0.63) / 0.94)), slope = 0.24 + 0.76 * ease((u - 0.16) / 0.68)
    const env = ease(t / 0.15) * (1 - ease((t - 0.8) / 0.65)), c = p - 0.27 + 0.64 * ease(t / 0.92)
    return Math.max(0, H * (1 - 0.78 * slump * slope) + H * 0.105 * env * Math.exp(-((u - c) ** 2) / 0.042) - H * 0.055 * env * Math.exp(-((u - c + 0.23) ** 2) / 0.035) + 2 * ease((t - 1.42) / 0.26))
  }
  const surfacePoints = (s: Row): Pt[] => s.nodes!.map((o, i) => [(i / N) * s.w, s.h - clamp(o.x, 0, s.h + 2)])
  function floodDraw(s: Row, t: number) {
    const W = s.w, H = s.h, pts = surfacePoints(s), p = s.failProgress!, front = W * (p + (1.13 - p) * ease(t / 0.79)), blend = ease(t / 0.26)
    const getY = (x: number) => { const i = Math.min(N - 1, Math.max(0, Math.floor((x / W) * N))); return mix(pts[i][1], pts[i + 1][1], clamp((x / W) * N - i)) }
    const edgeHeight = Math.max(0, H - getY(Math.min(W, front))), rx = mix(13, Math.min(22, Math.max(2, edgeHeight * 0.4)), blend), shoulder = front - rx
    if (shoulder >= W) { s.fill.setAttribute('d', `${curve(pts, true)} L${W} ${H + 2} H0Z`); return }
    if (shoulder <= 0) { s.fill.setAttribute('d', ''); return }
    const join = Math.max(0, shoulder - Math.min(65, W * 0.14)), startY = getY(join), naturalY = getY(shoulder)
    const y = Math.min(H, Math.max(startY, mix(naturalY, Math.max(startY, naturalY) + Math.min(3, Math.max(0, H - startY) * 0.08), blend))), ry = Math.max(0, (H - y) / 2), mid = y + ry
    const top: Pt[] = pts.filter((o) => o[0] < shoulder).map((o) => (o[0] <= join ? o : ([o[0], mix(startY, y, ease((o[0] - join) / Math.max(1, shoulder - join)))] as Pt)))
    top.push([shoulder, y])
    const cap: Pt[] = grayOffsets.map((v, i) => { const angle = -Math.PI / 2 + (i * Math.PI) / 4; return [mix(shoulder + v + 13, shoulder + rx * Math.cos(angle), blend), mix(y + (H - y) * grayLevels[i], mid + ry * Math.sin(angle), blend)] })
    s.fill.setAttribute('d', `${curve(top, true)}${tail(edgeCurve(cap))} H0Z`)
  }
  function failure(s: Row, now: number) {
    s.failAt = null; s.failProgress = s.p; s.elapsed = s.p * s.duration; s.stageStart = now; s.mode = 'flooding'; s.el.dataset.tone = 'error'
    s.size.textContent = labels.failed; operate(s, 'retry', labels.retryBusy, true); newNodes(s, s.h)
    if (reduced) { failed(s); return }
    floodDraw(s, 0)
  }
  function failed(s: Row) { s.mode = 'failed'; s.el.dataset.tone = 'error'; s.fill.setAttribute('d', full(s.w, s.h)); operate(s, 'retry', labels.retry) }
  function retryHeight(s: Row, u: number, t: number) {
    const H = s.h, delay = 0.17 * (1 - ease(u)), fall = ease((t - delay) / 0.98), env = Math.sin(Math.PI * fall), center = 0.18 + 0.69 * ease(t / 1.12)
    return Math.max(0, (H + 2) * (1 - fall) + H * 0.115 * env * Math.exp(-((u - center) ** 2) / 0.055) - H * 0.075 * env * Math.exp(-((u - center + 0.26) ** 2) / 0.05))
  }
  function retry(s: Row, now: number) {
    s.mode = 'retry-draining'; s.stageStart = now; s.size.textContent = labels.retrying; operate(s, 'retry', labels.retryBusy, true); newNodes(s, s.h + 2)
    if (reduced) startGray(s, now)
  }
  function startGray(s: Row, now: number) {
    s.mode = 'reloading'; s.stageStart = now; s.p = s.prevP = 0; s.motor = makeMotor(); s.approvedGray = false
    // The red has already drained away: the gray must be gray at once, not fade from red while it advances.
    s.fill.style.transition = 'none'; s.el.dataset.tone = 'neutral'; void s.fill.getBoundingClientRect(); s.fill.style.transition = ''
    s.size.textContent = formatSize(s.file.size); s.fill.setAttribute('d', ''); roll(s, 0, true); operate(s, 'pause', labels.retryBusy, true)
    if (reduced) { s.p = s.failProgress!; roll(s, s.p * 100, true); resumeRetry(s, now) }
  }
  function resumeRetry(s: Row, now: number) { s.mode = 'upload'; s.elapsed = s.p * s.duration; s.startedAt = now; s.prevP = s.p; operate(s, 'pause', labels.pause) }
  function complete(s: Row, now: number) {
    s.mode = 'complete-wait'; s.stageStart = now; s.p = 1; roll(s, 100); s.fill.setAttribute('d', full(s.w, s.h)); operate(s, 'check', labels.complete, true); s.el.dataset.tone = 'success'
  }
  function confirm(s: Row, now: number) {
    s.mode = 'confirm'; s.stageStart = now; s.el.dataset.confirm = 'true'; s.trash.disabled = true
    if (!reduced) {
      const colors = ['#79a88b', '#bdad79', '#8b9bb9', '#d4aaac']
      for (let i = 0; i < 19; i++) {
        const dot = document.createElement('i'); dot.className = cls.spark; dot.style.background = colors[i % 4]; s.confirm.appendChild(dot)
        const ang = i * 2.399, dist = 16 + (i % 5) * 7
        const anim = dot.animate([{ opacity: 1, transform: 'translate(0,0) scale(.8)' }, { opacity: 0, transform: `translate(${Math.cos(ang) * dist}px,${Math.sin(ang) * dist + 9}px) rotate(${i * 40}deg) scale(.4)` }], { duration: 550 + (i % 4) * 65, easing: 'cubic-bezier(.1,.6,.35,1)', fill: 'forwards' })
        anim.onfinish = () => dot.remove()
      }
    }
  }
  function done(s: Row) { s.mode = 'done'; s.el.dataset.confirm = 'false'; s.trash.disabled = false; operate(s, 'check', labels.complete, true); s.fill.setAttribute('d', full(s.w, s.h)); roll(s, 100, true) }
  function removeRow(s: Row, now: number) {
    if (['deleting', 'placeholder', 'smoke', 'collapse'].includes(s.mode)) return
    const fullRed = ['failed', 'flooding', 'retry-draining'].includes(s.mode)
    s.removedComplete = ['done', 'confirm', 'complete-wait'].includes(s.mode)
    s.el.dataset.confirm = 'false'; s.el.dataset.tone = 'neutral'; s.approvedGray = false
    s.mode = 'deleting'; s.stageStart = now; s.deleteFrom = fullRed ? 1 : s.p; s.p = s.deleteFrom; s.prevP = s.p; s.motor = makeMotor(); s.control.disabled = s.trash.disabled = true
    if (!reduced) s.trash.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-14deg)' }, { transform: 'rotate(0)' }], { duration: 250 })
    wake()
  }
  function placeholder(s: Row, now: number) {
    s.mode = 'placeholder'; s.stageStart = now; s.el.dataset.placeholder = 'true'; s.fill.setAttribute('d', '')
    const p = document.createElement('div'); p.className = cls.placeholder
    p.innerHTML = `<span class="${cls.removedMessage}">${icon('trash')}<span>${s.removedComplete ? labels.removed : labels.cancelled}</span></span>`
    s.el.appendChild(p); s.placeholder = p
  }
  function smoke(s: Row, now: number) {
    s.mode = 'smoke'; s.stageStart = now
    if (reduced) { collapse(s, now); return }
    const p = s.placeholder!, original = p.querySelector<HTMLElement>(`.${cls.removedMessage}`)!, box = original.getBoundingClientRect()
    const W = Math.max(50, box.width || 86), H = Math.max(12, box.height || 19)
    // Irregular Voronoi fragments: small two-dimensional pieces of the real icon and label.
    const cols = Math.max(5, Math.round(W / 9)), sites: Pt[] = []
    for (let y = 0; y < 3; y++) for (let x = 0; x < cols; x++) { const i = y * cols + x, jx = 0.5 + 0.24 * Math.sin(i * 12.9898 + 1), jy = 0.5 + 0.28 * Math.sin(i * 7.31 + 2); sites.push([((x + jx) * W) / cols, ((y + jy) * H) / 3]) }
    const cell = (site: Pt) => {
      let poly: Pt[] = [[0, 0], [W, 0], [W, H], [0, H]]
      for (const other of sites) {
        if (other === site) continue
        const nx = other[0] - site[0], ny = other[1] - site[1], limit = (other[0] ** 2 + other[1] ** 2 - site[0] ** 2 - site[1] ** 2) / 2
        const value = (P: Pt) => P[0] * nx + P[1] * ny - limit, out: Pt[] = []
        for (let j = 0; j < poly.length; j++) {
          const A = poly[j], B = poly[(j + 1) % poly.length], a = value(A), b = value(B)
          if (a <= 0) out.push(A)
          if ((a <= 0) !== (b <= 0)) { const t = a / (a - b); out.push([mix(A[0], B[0], t), mix(A[1], B[1], t)]) }
        }
        poly = out; if (!poly.length) break
      }
      return poly
    }
    sites.forEach((site, i) => {
      const polygon = cell(site)
      if (polygon.length < 3) return
      const layer = p.cloneNode(true) as HTMLElement, part = layer.querySelector<HTMLElement>(`.${cls.removedMessage}`)!
      part.style.clipPath = `polygon(${polygon.map((v) => `${((v[0] / W) * 100).toFixed(2)}% ${((v[1] / H) * 100).toFixed(2)}%`).join(',')})`
      s.el.appendChild(layer)
      const scatter = (i % 5) * 1.5 + 5, dx = (site[0] / W - 0.5) * 35 + Math.sin(i * 2.39) * scatter, dy = (site[1] / H - 0.5) * 22 - 7 + Math.cos(i * 2.39) * scatter
      layer.animate([
        { opacity: 1, transform: 'translate(0,0)', filter: 'blur(0px)' },
        { opacity: 0.78, transform: `translate(${dx * 0.45}px,${dy * 0.45}px)`, filter: 'blur(.5px)', offset: 0.27 },
        { opacity: 0, transform: `translate(${dx}px,${dy}px) rotate(${Math.sin(i * 1.7) * 6}deg)`, filter: 'blur(5px)' },
      ], { duration: 420 + (i % 6) * 25, delay: (i % 4) * 19, fill: 'forwards', easing: 'cubic-bezier(.15,.55,.35,1)' })
    })
    p.style.visibility = 'hidden'
  }
  function collapse(s: Row, now: number) {
    s.mode = 'collapse'; s.stageStart = now
    if (!reduced) s.el.animate([{ height: '64px', minHeight: '64px', paddingTop: '10px', paddingBottom: '10px', opacity: 1 }, { height: '0px', minHeight: '0px', paddingTop: '0px', paddingBottom: '0px', opacity: 0, marginBottom: '-7px', borderWidth: '0px' }], { duration: 270, easing: 'ease-in-out', fill: 'forwards' })
  }
  function discard(s: Row) { s.slots.forEach((v) => settle(v, v.current)); ro.unobserve(s.el); rows.delete(s.el); s.el.remove() }

  function updateRow(s: Row, wall: number, dt: number, realDt: number) {
    if (!s.w) return
    const since = wall - (s.stageStart ?? 0)
    if (s.mode === 'upload') {
      s.p = clamp((s.elapsed + Math.max(0, wall - s.startedAt) / 1000) / s.duration)
      if (s.failAt !== null && s.p >= s.failAt) { s.p = s.failAt; roll(s, s.p * 100); s.prevP = s.p; failure(s, wall); return }
      roll(s, s.p * 100); paint(s, dt, realDt); if (s.p >= 1) complete(s, wall)
    } else if (s.mode === 'paused') paint(s, dt, realDt)
    else if (s.mode === 'flooding') {
      const t = (since / 1000) * flowSpeed, n = Math.max(1, Math.ceil((dt * flowSpeed) / 0.004))
      for (let j = 0; j < n; j++) step(s, (dt * flowSpeed) / n, (u) => floodHeight(s, u, Math.min(floodTime, t)))
      floodDraw(s, Math.min(floodTime, t)); if (t >= floodTime + 0.28) failed(s)
    } else if (s.mode === 'retry-draining') {
      const t = (since / 1000) * flowSpeed, n = Math.max(1, Math.ceil((dt * flowSpeed) / 0.004))
      for (let j = 0; j < n; j++) step(s, (dt * flowSpeed) / n, (u) => retryHeight(s, u, t))
      s.fill.setAttribute('d', `${curve(surfacePoints(s), true)} L${s.w} ${s.h + 2} H0Z`)
      if (t >= 1.38 && (!s.nodes!.some((o) => o.x > 0.35) || t >= 1.7)) startGray(s, wall)
    } else if (s.mode === 'reloading') {
      const u = clamp(since / 1450); s.p = s.failProgress! * u; roll(s, s.p * 100); paint(s, dt, realDt); if (u >= 1) { s.p = s.failProgress!; resumeRetry(s, wall) }
    } else if (s.mode === 'complete-wait') { if (since > 190 && s.slots.every((o) => !o.anim)) confirm(s, wall) }
    else if (s.mode === 'confirm') { if (since > 1070) done(s) }
    else if (s.mode === 'deleting') {
      const t = clamp(since / ((0.48 + s.deleteFrom! * 0.22) * 1000)); s.p = s.deleteFrom! * (1 - ease(t)); paint(s, dt, realDt); roll(s, s.p * 100); if (t >= 1) placeholder(s, wall)
    } else if (s.mode === 'placeholder' && since > 470) smoke(s, wall)
    else if (s.mode === 'smoke' && since > 680) collapse(s, wall)
    else if (s.mode === 'collapse' && since > 280) discard(s)
  }

  // Soft-membrane drop zone: adaptive height, weight response, magnetic cursor and a traveling ripple.
  const zNodes = Array.from({ length: ZN }, (_, i) => ({ x: i / (ZN - 1), h: 0, v: 0 }))
  const spring = (p: number): Spring => ({ p, v: 0 })
  const zHeight = spring(218), cursor = spring(0.5), magnet = spring(0), lift = spring(0), membrane = spring(0)
  let cursorTarget = 0.5, zoneW = 0, zoneKey = '', lastContent = ''
  const zoneResize = new ResizeObserver(() => { const w = zone.clientWidth; if (w !== zoneW) { zoneW = w; zoneKey = '' } })
  zoneResize.observe(zone)
  const springStep = (s: Spring, target: number, k: number, d: number, dt: number) => { s.v += (k * (target - s.p) - d * s.v) * dt; s.p += s.v * dt }

  function enqueue(files: UploadFile[], failFirst = false, at = 0.5) { if (!files.length) return; jobs.push({ files: [...files], failFirst, at: clamp(at, 0.055, 0.945) }); wake() }
  function beginJob() {
    if (active || !jobs.length) return
    const job = jobs.shift()!, total = job.files.reduce((a, f) => a + f.size, 0)
    active = { ...job, t: 0, weight: clamp(13 + Math.log2(1 + total / 1e6) * 5, 16, 42), initial: zNodes.map((n) => n.h), created: 0, end: Math.max(1.43, 0.76 + (job.files.length - 1) * 0.12 + 0.55) }
  }
  function targetSurface(x: number, i: number) {
    if (active) {
      const { weight = 0, at } = active, t = active.t!, pool = 36 + weight * 0.47, near = pool + 14 * gauss(x, at, 0.22)
      if (t < 0.25) return mix(active.initial![i], near, ease(t / 0.25))
      const elapsed = t - 0.25, d = Math.abs(x - at), a = weight
      const dep = -a * gauss(d, 0, 0.105) * Math.sin(Math.PI * clamp(elapsed / 0.26)), travel = elapsed * 0.78, packet = gauss(d, travel, 0.11)
      const wave = a * packet * Math.sin((d - travel) * 34 + 1.25) * ease(elapsed / 0.12) * Math.exp(-elapsed * 2.15), rebound = a * 0.42 * gauss(d, 0, 0.16) * Math.sin(Math.PI * clamp((elapsed - 0.19) / 0.38))
      return Math.max(0, (near + dep + wave + rebound) * (1 - ease((t - 0.79) / 0.55)))
    }
    if (dragging) { const stretch = clamp(Math.abs(cursor.v) * 95, 0, 24), attract = Math.max(0, lift.p), width = 0.14 + stretch * 0.002 + magnet.p * 0.035; return 12 + attract * gauss(x, cursor.p, width) + attract * 0.16 * gauss(x, cursor.p, 0.28) + stretch * 0.3 * gauss(x, cursor.p, 0.28) }
    return hover ? 3 + 7 * gauss(x, cursor.p, 0.16) : 0
  }
  function zoneContent(W: number, H: number) {
    const p = membrane.p, expanded = ease((H - 75) / 105), off = active ? 1 - ease((active.t! - 0.06) / 0.22) * (1 - ease((active.t! - 0.87) / 0.26)) : 1
    const compact = (1 - ease((H - 82) / 46)) * off, cy = H * 0.34, dy = p * 11, largeOpacity = expanded * off
    return `<g opacity="${largeOpacity}"><g transform="translate(${W / 2 - 24} ${cy - 24}) scale(.75)" fill="none" stroke="currentColor" style="color:inherit" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path transform="translate(0 ${p * 7})" d="M32 6V25M25 18L32 25L39 18"/><path d="M8 36V46Q8 ${53 + p * 2} 15 ${53 + p * 2}H49Q56 ${53 + p * 2} 56 46V36"/><path d="M8 36C18 36 23 ${36 + dy} 32 ${36 + dy}S46 36 56 36"/></g><text x="${W / 2}" y="${cy + 49}" text-anchor="middle" font-size="13" font-weight="550">${labels.dropTitle}</text><text x="${W / 2}" y="${cy + 68}" text-anchor="middle" font-size="11" opacity=".58">${labels.browse}</text></g><g opacity="${compact}"><path d="M${W / 2 - (18 + labels.addMore.length * 6.2) / 2} ${H / 2}h10m-5 -5v10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><text x="${W / 2 - (18 + labels.addMore.length * 6.2) / 2 + 18}" y="${H / 2 + 4}" text-anchor="start" font-size="13" font-weight="500">${labels.addMore}</text></g>`
  }
  /** True while the zone is still moving: it keeps the frame loop alive. */
  function updateZone(dt: number, wall: number) {
    beginJob()
    if (active) {
      active.t! += dt
      while (active.created! < active.files.length && active.t! >= 0.76 + 0.12 * active.created!) { const i = active.created!++; createRow(active.files[i], wall, active.failFirst && i === 0) }
      if (active.t! >= active.end!) { active = null; beginJob() }
    }
    const expanded = dragging || active || rows.size === 0 || wall < holdUntil, targetH = expanded ? 218 : 68
    const n = Math.max(1, Math.ceil(dt / STEP)), h = dt / n
    if (reduced) { zHeight.p = targetH; zNodes.forEach((o) => { o.h = 0; o.v = 0 }) }
    else for (let j = 0; j < n; j++) {
      springStep(zHeight, targetH, 190, 25, h); springStep(cursor, cursorTarget, 120, 18, h); springStep(magnet, dragging ? 1 : 0, 100, 16, h); springStep(lift, dragging ? 26 : 0, 150, 20, h)
      springStep(membrane, active ? (1.15 + active.weight! / 65) * Math.sin(Math.PI * clamp(active.t! / 0.65)) : dragging ? 1.1 : hover ? 0.8 : 0, 260, 19, h)
      const old = zNodes.map((o) => o.h)
      zNodes.forEach((o, i) => { const force = 180 * (targetSurface(o.x, i) - o.h) - 15 * o.v + 180 * (old[Math.max(0, i - 1)] + old[Math.min(ZN - 1, i + 1)] - 2 * o.h); o.v += force * h; o.h += o.v * h })
    }
    const H = Math.round(clamp(zHeight.p, 60, 230) * 10) / 10, W = zoneW || zone.clientWidth
    if (!W) return false
    const key = `${W} ${H} ${zNodes.map((o) => Math.round(o.h * 10)).join(',')} ${Math.round(membrane.p * 100)} ${active ? Math.round(active.t! * 100) : ''}`
    if (key !== zoneKey) {
      zoneKey = key; zone.style.height = `${H}px`; zsvg.setAttribute('viewBox', `0 0 ${W} ${H}`)
      const points: Pt[] = zNodes.map((o) => [o.x * W, H - Math.max(0, o.h)])
      // A sliver of a pixel or two would show as a white line along the bottom edge: below that, the surface is flat and draws nothing.
      const d = zNodes.some((o) => o.h > 0.8) ? `${curve(points, true)} V${H + 10} H0Z` : ''
      zpath.setAttribute('d', d); zclip.setAttribute('d', d)
      const content = zoneContent(W, H)
      if (content !== lastContent) { lastContent = content; zc.innerHTML = content; zi.innerHTML = content; zc.style.color = 'var(--color-text-primary)'; zi.style.color = 'var(--color-surface-neutral)' }
    }
    const moving = Math.abs(zHeight.p - targetH) > 0.05 || Math.abs(zHeight.v) > 0.05 || zNodes.some((o) => Math.abs(o.h) > 0.02 || Math.abs(o.v) > 0.05) || Math.abs(membrane.p) > 0.01 || Math.abs(membrane.v) > 0.01 || Math.abs(cursor.p - cursorTarget) > 0.001 || Math.abs(cursor.v) > 0.001 || Math.abs(lift.p) > 0.05 || Math.abs(magnet.p) > 0.01
    return moving
  }
  const STATIC: Mode[] = ['done', 'failed']
  function tick(wall: number) {
    raf = 0
    if (destroyed) return
    const realDt = Math.max(0.001, (wall - last) / 1000), dt = Math.min(0.05, realDt)
    last = wall
    const zoneMoving = updateZone(dt, wall)
    for (const s of [...rows.values()]) updateRow(s, wall, dt, realDt)
    const busy = zoneMoving || wall < holdUntil || dragging || hover || !!active || jobs.length > 0 || [...rows.values()].some((s) => !STATIC.includes(s.mode))
    idle = busy ? 0 : idle + 1
    if (idle < 20) raf = requestAnimationFrame(tick)
  }
  function wake() { idle = 0; if (!raf && !destroyed) { last = performance.now(); raf = requestAnimationFrame(tick) } }

  const toFiles = (list: FileList | null): UploadFile[] => [...(list ?? [])].map((f) => ({ name: f.name, size: f.size }))
  zone.onclick = () => input.click()
  input.onchange = () => { enqueue(toFiles(input.files)); input.value = '' }
  zone.onpointermove = (e) => { const box = zone.getBoundingClientRect(); cursorTarget = clamp((e.clientX - box.left) / box.width); wake() }
  zone.onpointerenter = () => { hover = true; wake() }
  zone.onpointerleave = () => { hover = false; wake() }
  zone.ondragenter = (e) => { e.preventDefault(); dragDepth++; dragging = true; wake() }
  zone.ondragover = (e) => { e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; const box = zone.getBoundingClientRect(); cursorTarget = clamp((e.clientX - box.left) / box.width); dragging = true; wake() }
  zone.ondragleave = (e) => { e.preventDefault(); if (--dragDepth <= 0) { dragDepth = 0; dragging = false; wake() } }
  zone.ondrop = (e) => { e.preventDefault(); dragDepth = 0; dragging = false; enqueue(toFiles(e.dataTransfer?.files ?? null), false, cursorTarget) }

  function seed(items: SeedItem[]) {
    const now = performance.now()
    for (const it of items) {
      const s = createRow(it.file, now, false, false)
      if (it.state === 'done') { s.p = s.prevP = 1; s.el.dataset.tone = 'success'; done(s) }
      else if (it.state === 'failed') {
        s.p = s.prevP = s.failProgress = it.progress ?? 0.64; s.failAt = null; s.mode = 'failed'; s.el.dataset.tone = 'error'; s.size.textContent = labels.failed
        roll(s, s.p * 100, true); failed(s)
      } else { s.p = s.prevP = it.progress ?? 0.4; s.elapsed = s.p * s.duration; s.startedAt = now; roll(s, s.p * 100, true) }
    }
    zoneKey = ''; wake()
  }
  function addQuiet(file: UploadFile, failFirst = false) { createRow(file, performance.now(), failFirst); wake() }
  function reset() { active = null; jobs = []; for (const s of [...rows.values()]) discard(s); zNodes.forEach((o) => { o.h = o.v = 0 }); zoneKey = ''; wake() }
  function destroy() {
    destroyed = true; cancelAnimationFrame(raf); ro.disconnect(); zoneResize.disconnect()
    for (const s of rows.values()) s.slots.forEach((v) => v.anim?.cancel())
    zone.onclick = zone.onpointermove = zone.onpointerenter = zone.onpointerleave = zone.ondragenter = zone.ondragover = zone.ondragleave = zone.ondrop = null
    input.onchange = null; rows.clear(); list.replaceChildren()
  }
  wake()
  return { add: (files, failFirst = false) => enqueue(files, failFirst), addQuiet, seed, reset, destroy }
}
