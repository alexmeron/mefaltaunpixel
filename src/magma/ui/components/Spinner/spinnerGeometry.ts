/**
 * The geometry of the Liquid Spinner, ported one to one from the reference: a lemniscate (infinity) and a circle,
 * each traced by a tapering ribbon whose head runs along the path while its tail stretches and recovers.
 */
const TAU = Math.PI * 2
const wrap = (v: number, m: number) => ((v % m) + m) % m
type Vec = [number, number]

const point = (t: number): Vec => { const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s; return [32 + 23 * c / d, 32 + 30.5 * s * c / d] }

// Arc length of the lemniscate, sampled once, so the head moves at an even pace along it.
const COUNT = 1024
const lut = [0]
let previous = point(0)
for (let i = 1; i <= COUNT; i++) { const p = point(i / COUNT * TAU); lut.push(lut[i - 1] + Math.hypot(p[0] - previous[0], p[1] - previous[1])); previous = p }
export const PATH_LENGTH = lut[COUNT]
export const CIRCLE_LENGTH = TAU * 21

function position(s: number): Vec {
  s = wrap(s, PATH_LENGTH)
  let lo = 0, hi = COUNT
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (lut[m] <= s) lo = m; else hi = m }
  return point((lo + (s - lut[lo]) / (lut[hi] - lut[lo])) / COUNT * TAU)
}

interface Frame { p: Vec; t: Vec; n: Vec }
function frame(s: number): Frame {
  const p = position(s), a = position(s - 0.08), b = position(s + 0.08), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1
  return { p, t: [dx / l, dy / l], n: [-dy / l, dx / l] }
}
function circleFrame(s: number): Frame {
  const a = s / 21
  return { p: [32 + 21 * Math.cos(a), 32 + 21 * Math.sin(a)], t: [-Math.sin(a), Math.cos(a)], n: [-Math.cos(a), -Math.sin(a)] }
}

const add = (a: Vec, b: Vec, k: number): Vec => [a[0] + b[0] * k, a[1] + b[1] * k]
const fmt = (p: Vec) => p.map((x) => x.toFixed(3)).join(' ')
function line(pts: Vec[]) {
  let d = ''
  for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i]; d += ' Q' + fmt(p) + ' ' + fmt([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]) }
  return d + ' L' + fmt(pts[pts.length - 1])
}

function shape(head: number, span: number, t: number, curve: (s: number) => Frame, wobble: number) {
  const left: Vec[] = [], right: Vec[] = [], n = 100
  const width = (u: number) => 1.15 + 3.4 * Math.pow(u, 0.74) - 0.55 * Math.pow(u, 6) + wobble * Math.sin(Math.PI * u) * Math.sin(t * 1.7 + u * 5)
  for (let i = 0; i <= n; i++) { const u = i / n, f = curve(head - span + u * span), w = width(u); left.push(add(f.p, f.n, w)); right.push(add(f.p, f.n, -w)) }
  const a = curve(head - span), b = curve(head), wa = width(0), wb = width(1)
  return 'M' + fmt(left[0]) + line(left) + ' C' + fmt(add(left[n], b.t, wb * 1.33)) + ' ' + fmt(add(right[n], b.t, wb * 1.33)) + ' ' + fmt(right[n]) + line(right.slice().reverse()) + ' C' + fmt(add(right[0], a.t, -wa * 1.33)) + ' ' + fmt(add(left[0], a.t, -wa * 1.33)) + ' ' + fmt(left[0]) + 'Z'
}

/** The state of one spinner: where its head is, how long its tail is and how fast that is changing. */
export interface SpinnerState { t: number; head: number; span: number; v: number }
export const initialSpinnerState = (): SpinnerState => ({ t: 0, head: 0, span: PATH_LENGTH * 0.27, v: 0 })

/**
 * Advances the state by `dt` seconds (already scaled by the speed). Calm (standard motion): the head runs at a constant
 * pace and the tail keeps a constant length, so the ribbon only travels, it does not stretch.
 */
export function stepSpinner(s: SpinnerState, dt: number, calm = false) {
  s.t += dt
  if (calm) { s.head += PATH_LENGTH / 1.65 * dt; s.span = PATH_LENGTH * 0.27; s.v = 0; return }
  const velocity = PATH_LENGTH / 1.65 * (1 + 0.105 * Math.sin(s.t * TAU / 1.65 * 2))
  s.head += velocity * dt
  const target = PATH_LENGTH * (0.255 + 0.045 * Math.sin(s.t * TAU / 1.65 * 2 - 0.55))
  const steps = Math.max(1, Math.ceil(dt / 0.005)), h = dt / steps
  for (let i = 0; i < steps; i++) { s.v += (185 * (target - s.span) - 23 * s.v) * h; s.span += s.v * h }
}

/** The path data of the ribbon for the given variant. */
export function spinnerPath(s: SpinnerState, circular: boolean, calm = false) {
  const wobble = calm ? 0 : 0.25
  return circular
    ? shape(s.head / PATH_LENGTH * CIRCLE_LENGTH, s.span / PATH_LENGTH * CIRCLE_LENGTH, s.t, circleFrame, wobble)
    : shape(s.head, s.span, s.t, frame, wobble)
}
