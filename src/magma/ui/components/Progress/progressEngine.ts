/**
 * Liquid physics of the Magma Progress, ported 1:1 from the reference: a chain of 41 springs shapes the leading edge,
 * a second spring turns its speed into the stretch of the tip, and the body, the tip and the green wave are drawn as
 * SVG paths. It is plain state with no DOM, so rendering never resets it.
 */
const N = 40
const FLOW_SECONDS = 4
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const smooth = (t: number) => { const c = clamp(t); return c * c * (3 - 2 * c) }

export interface ProgressTuning {
  fluidity: number
  bodyMotion: boolean
  amplitude: number
  viscosity: number
  surfaceTension: number
  colorTransition: number
  /** Standard motion: the completion wipe has a straight front instead of a wave. */
  straight?: boolean
}

type Point = [number, number]

function curve(pts: Point[]) {
  let d = ''
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)]!, b = pts[i]!, c = pts[i + 1]!, e = pts[Math.min(pts.length - 1, i + 2)]!
    const c1: Point = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6]
    const c2: Point = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6]
    if (i === 0) c1[1] = b[1]
    if (i === pts.length - 2) c2[1] = c[1]
    d += ' C' + c1.join(' ') + ' ' + c2.join(' ') + ' ' + c.join(' ')
  }
  return d
}

export class ProgressEngine {
  W = 320
  H = 14
  p = 0
  target = 0
  private t = 0
  private energy = 0
  private direction = 1
  private flow = 0
  private fv = 0
  private done = false
  private ft = 0
  private x = Array.from({ length: N + 1 }, () => -2)
  private v = Array.from({ length: N + 1 }, () => 0)
  private body = true

  /** Adopts the track size; false while it has none (hidden). Springs keep their relative position. */
  measure(w: number, h: number) {
    if (!w || !h) return false
    if (w !== this.W || h !== this.H) {
      for (let i = 0; i <= N; i++) { this.x[i] = this.x[i]! / this.W * w; this.v[i] = this.v[i]! / this.W * w }
      this.W = w; this.H = h
    }
    return true
  }

  /** Starts at `value` (0..1) already settled, with no entrance. */
  settle(value: number) {
    this.p = this.target = clamp(value)
    const base = -2 + (this.W + 4) * this.p
    this.x.fill(base); this.v.fill(0)
    this.energy = 0; this.flow = this.fv = 0
    this.done = false; this.ft = 0
  }

  /** A new value (0..1) arrives: the edge follows it with the springs lagging behind. */
  nudge(value: number) {
    const next = clamp(value)
    if (next === this.target) return
    this.direction = next >= this.p ? 1 : -1
    this.target = next
    this.energy = 1
  }

  /** Advances the simulation by `dt` seconds; true while it still moves. */
  step(dt: number, c: ProgressTuning, reduced: boolean) {
    const { W, H } = this
    this.body = c.bodyMotion
    this.t += dt
    this.p = this.target
    this.energy *= Math.exp(-dt * 5)
    const p = this.p
    const base = -2 + (W + 4) * p
    const amp = c.amplitude * (H / 48)
    const goal = (u: number) => base + amp * Math.sin(Math.PI * p) * (Math.sin(Math.PI * u) * 0.85 + Math.sin(u * Math.PI * 2 - this.t * 6) * 0.22 * this.energy) * (this.direction === 1 ? 1 : -0.7)
    const ns = Math.max(1, Math.ceil(dt / 0.004)), h = dt / ns
    const kT = 250 + c.surfaceTension * 12, damp = 12 + c.viscosity * 0.23
    const x = this.x, v = this.v
    for (let j = 0; j < ns; j++) {
      if (reduced) { x.fill(base); v.fill(0); this.flow = this.fv = 0; continue }
      const forces = x.map((xi, i) => 240 * (goal(i / N) - xi) + kT * (x[Math.max(0, i - 1)]! + x[Math.min(N, i + 1)]! - 2 * xi) - damp * v[i]!)
      for (let i = 0; i <= N; i++) { v[i] = v[i]! + forces[i]! * h; x[i] = x[i]! + v[i]! * h }
      const f = clamp(v[N / 2]! / Math.max(28, W / FLOW_SECONDS * 0.7), -1, 1) * (c.fluidity / 100)
      this.fv += (165 * (f - this.flow) - 16 * this.fv) * h
      this.flow = clamp(this.flow + this.fv * h, -1, 1)
    }
    if (p < 1) { this.done = false; this.ft = 0 }
    if (p >= 1 && x.every((xi) => xi > W - 0.25)) {
      if (!this.done) { this.done = true; x.fill(W + 2); v.fill(0); this.ft = 0.001 }
      this.ft = Math.min(c.colorTransition / 1000, this.ft + dt)
    }
    return this.energy > 0.005 || Math.abs(this.flow) > 0.002 || Math.abs(this.fv) > 0.003 || v.some((o) => Math.abs(o) > 0.03) || (this.done && this.ft < c.colorTransition / 1000)
  }

  private bodySurface(end: number, bottom: boolean, b: number): Point[] {
    if (end <= 0 || !this.body || b < 0.001) return []
    const { H, t } = this
    const count = Math.max(2, Math.ceil(end / 3)), points: Point[] = []
    for (let i = 0; i <= count; i++) {
      const x = end * i / count, env = smooth(x / (H * 1.2)) * smooth((end - x) / (H * 1.2))
      const w = 0.48 + 0.31 * Math.sin(x / (H * 0.92) - t * 5.2) + 0.18 * Math.sin(x / (H * 1.6) - t * 3.1 + 0.8)
      const wobble = H * (bottom ? 0.035 : 0.105) * b * env * clamp(w)
      points.push([x, bottom ? H - wobble : wobble])
    }
    return bottom ? points.reverse() : points
  }

  private liquid() {
    const { H, t, x } = this
    const r = H / 2, b = clamp(Math.abs(this.flow)), s = clamp(this.flow, -1, 1), mid = x[N / 2]!
    const variation = 0.65 * Math.sin(t * 7.3) + 0.35 * Math.sin(t * 4.17 + 0.8)
    const tip = mid + H * b * (0.045 + 0.055 * variation)
    const tx = Math.min(tip - r * 0.8, mid + (x[0]! - mid) * 0.5 - r - H * 0.18 * s)
    const bx = Math.min(tip - r * 0.8, mid + (x[N]! - mid) * 0.5 - r + H * 0.10 * s)
    const cy = H * (0.5 + 0.025 * s + 0.025 * b * variation)
    const width = H * (1.15 + 0.75 * b), upper: Point[] = [], lower: Point[] = []
    for (let i = 0; i <= 30; i++) {
      const u = i / 30, envelope = Math.sin(Math.PI * u) ** 2
      const wave = 0.65 + 0.23 * Math.sin(Math.PI * u * 1.1 - t * 7.3) + 0.12 * Math.sin(Math.PI * u * 0.6 - t * 4.17 + 0.8)
      upper.push([tx - width * (1 - u), H * 0.10 * b * envelope * wave])
      lower.push([bx - width * 0.77 * u, H - H * 0.025 * b * envelope * (0.7 + 0.3 * Math.sin(Math.PI * u - t * 5.2))])
    }
    const topC = tx + (tip - tx) * 0.5523, botC = bx + (tip - bx) * 0.5523
    const topBody = this.bodySurface(upper[0]![0], false, b), bottomBody = this.bodySurface(lower[lower.length - 1]![0], true, b)
    return 'M-100 0 H' + (topBody.length ? 0 : upper[0]![0]) + curve(topBody) + curve(upper) + ' C' + topC + ' 0 ' + tip + ' ' + (cy * 0.4477) + ' ' + tip + ' ' + cy +
      ' C' + tip + ' ' + (cy + (H - cy) * 0.5523) + ' ' + botC + ' ' + H + ' ' + bx + ' ' + H + curve(lower) + curve(bottomBody) + ' H-100 Z'
  }

  /** The three paths of the frame: the body, its clip for the green wave, and the green wave. */
  paths(colorTransition: number, reduced: boolean, straight = false) {
    const { W, H } = this
    const d = this.done ? 'M0 0H' + W + 'V' + H + 'H0Z' : this.liquid()
    let green = ''
    if (this.ft > 0) {
      const z = reduced ? 1 : clamp(this.ft / (colorTransition / 1000))
      const x = -H + smooth(z) * (W + H * 2), w = straight ? 0 : H * 0.31 * Math.sin(Math.PI * z)
      green = 'M-30 -2 L' + (x - w) + ' -2 C' + (x + w * 1.6) + ' ' + H * 0.19 + ' ' + (x - w * 1.4) + ' ' + H * 0.48 + ' ' + (x + w) + ' ' + H * 0.71 +
        ' Q' + (x + w * 1.6) + ' ' + H * 0.94 + ' ' + (x + w * 0.6) + ' ' + (H + 2) + ' L-30 ' + (H + 2) + 'Z'
    }
    return { body: d, mask: d, green }
  }
}
