import { DAY_MS, type CalendarMode } from './Calendar.defaults'

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const rand = (n: number, s = 0) => { const x = Math.sin(n * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x) }
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

interface Scalar { p: number; v: number }
const scalar = (p: number): Scalar => ({ p, v: 0 })
/** Semi-implicit spring, sub-stepped. Returns true while it is still moving. */
function spring(s: Scalar, t: number, dt: number, k: number, d: number) {
  if (reducedMotion()) { s.p = t; s.v = 0; return false }
  const n = Math.max(1, Math.ceil(dt / 0.004)), h = dt / n
  for (let i = 0; i < n; i++) { s.v += (k * (t - s.p) - d * s.v) * h; s.p += s.v * h }
  if (Math.abs(s.p - t) < 0.001 && Math.abs(s.v) < 0.005) { s.p = t; s.v = 0; return false }
  return true
}

export interface EngineInput {
  mode: CalendarMode
  start: number | null
  end: number | null
  pending: boolean
  hover: number | null
  organic: boolean
  weeks: boolean
  indicator: boolean
  variation: number
  tension: number
  viscosity: number
  slow: boolean
}
interface EngineCell { d: number; el: HTMLElement; i: number; x: number; y: number; p: number }

/** The inclusive range the calendar currently shows, or null with no selection. */
export function selectionBounds(i: Pick<EngineInput, 'mode' | 'start' | 'end' | 'pending' | 'hover'>): [number, number] | null {
  if (i.start === null) return null
  const e = i.mode === 'single' ? i.start : i.pending ? (i.hover ?? i.start) : (i.end ?? i.start)
  return [Math.min(i.start, e), Math.max(i.start, e)]
}

const circle = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${Math.max(0, r)}"/>`

/** The organic connection between two neighbouring days of a range: a neck whose shape depends on the seed. */
function bridge(a: EngineCell, b: EngineCell, p: number, r: number, V: number, seed: number) {
  const len = b.x - a.x, ra = r * a.p, rb = r * b.p, e = Math.sin(Math.PI * p)
  const m = len * (0.5 + (rand(seed, 8) - 0.5) * 0.62 * V * e), shift = (rand(seed, 9) - 0.5) * r * 0.9 * V * e, neck = r * p ** (1.25 + V * rand(seed, 10) * 2.1)
  const upper = shift - neck * (1 + V * 0.5 * e * (rand(seed, 13) - 0.5)), lower = shift + neck * (1 + V * 0.5 * e * (rand(seed, 14) - 0.5)), shoulder = V * e * r * 0.24, ut = rand(seed, 15), lt = rand(seed, 16)
  return `<path transform="translate(${a.x} ${a.y})" d="M0 ${-ra} C${m * 0.32} ${-ra - shoulder * ut} ${m * 0.65} ${upper + shoulder} ${m} ${upper} C${m + (len - m) * 0.35} ${upper - shoulder} ${m + (len - m) * 0.7} ${-rb + shoulder * (1 - ut)} ${len} ${-rb} L${len} ${rb} C${m + (len - m) * 0.7} ${rb + shoulder * lt} ${m + (len - m) * 0.3} ${lower - shoulder} ${m} ${lower} C${m * 0.65} ${lower + shoulder} ${m * 0.3} ${ra - shoulder * (1 - lt)} 0 ${ra}Z"/>`
}

/**
 * The liquid of the Calendar, ported one to one from the reference: springs per day, per bridge and per week wrap,
 * and the single-date drop. It owns all of it outside React, so a render never resets position or velocity.
 */
export class CalendarEngine {
  private cells: EngineCell[] = []
  private states = new Map<number, { p: number; v: number; e: Scalar; target: number; changed: number }>()
  private bridges = new Map<number, { p: number; v: number; target: number; changed: number }>()
  private wraps = new Map<number, { target: number; time: number }>()
  private blob: { x: Scalar; y: Scalar; tx: Scalar; ty: Scalar; a: Scalar } | null = null
  private raf = 0
  private last = 0
  private clock = 0
  private grid: HTMLElement
  private svg: SVGSVGElement
  private ranges: SVGGElement
  private ends: SVGGElement
  private read: () => EngineInput

  constructor(grid: HTMLElement, svg: SVGSVGElement, ranges: SVGGElement, ends: SVGGElement, read: () => EngineInput) {
    this.grid = grid
    this.svg = svg
    this.ranges = ranges
    this.ends = ends
    this.read = read
  }

  /** A new month: new days, new springs, as in the reference. */
  setCells(cells: { d: number; el: HTMLElement }[]) {
    this.cells = cells.map((c, i) => ({ ...c, i, x: 0, y: 0, p: 0 }))
    this.states.clear(); this.bridges.clear(); this.wraps.clear(); this.blob = null
    this.wake()
  }

  wake() {
    if (this.raf) return
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.draw)
  }

  destroy() { cancelAnimationFrame(this.raf); this.raf = 0 }

  private draw = (now: number) => {
    const input = this.read()
    const { mode, organic, weeks, indicator, tension, viscosity } = input
    const dt = Math.min(0.032, (now - this.last) / 1000) / (input.slow ? 4 : 1)
    this.last = now
    this.clock += dt
    const reduced = reducedMotion()
    let moving = false
    const { cells, states, bridges, wraps } = this
    const w = this.grid.clientWidth / 7, h = 39, r = Math.min(w, h) * 0.43
    const V = organic ? input.variation / 100 : 0
    const k = 210 + tension * 1.6, damp = 14 + viscosity * 0.27
    const b = selectionBounds(input)
    this.svg.setAttribute('viewBox', `0 0 ${w * 7} ${h * 6}`)
    let shapes = '', points = ''
    cells.forEach((c) => { c.x = (c.i % 7 + 0.5) * w; c.y = (Math.floor(c.i / 7) + 0.5) * h; c.el.style.color = ''; c.el.style.fontWeight = '' })

    if (mode === 'single') {
      const target = cells.find((c) => c.d === input.start)
      if (target && !this.blob) this.blob = { x: scalar(target.x), y: scalar(target.y), tx: scalar(target.x), ty: scalar(target.y), a: scalar(0) }
      const blob = this.blob
      if (blob) {
        moving = spring(blob.a, target ? 1 : 0, dt, k, damp) || moving
        if (target) {
          if (!indicator) { blob.x.p = blob.tx.p = target.x; blob.y.p = blob.ty.p = target.y; blob.x.v = blob.y.v = blob.tx.v = blob.ty.v = 0 }
          else {
            moving = spring(blob.x, target.x, dt, k * 1.55, damp * 1.3) || moving
            moving = spring(blob.y, target.y, dt, k * 1.55, damp * 1.3) || moving
            moving = spring(blob.tx, target.x, dt, k * 0.46, damp * 0.9) || moving
            moving = spring(blob.ty, target.y, dt, k * 0.46, damp * 0.9) || moving
          }
        }
        const dx = blob.x.p - blob.tx.p, dy = blob.y.p - blob.ty.p, dist = Math.hypot(dx, dy), angle = Math.atan2(dy, dx)
        const stretch = indicator ? Math.min(dist, r * 2.9) : 0, R = r * clamp(blob.a.p), energy = clamp(stretch / r)
        const rear = R * (1 - 0.69 * energy), neck = R * (1 - 0.62 * energy), L = -stretch, bend = R * 0.13 * energy * Math.sin(this.clock * 9)
        if (R > 0.01) {
          points = `<path transform="translate(${blob.x.p} ${blob.y.p}) rotate(${angle * 180 / Math.PI})" d="M${L} ${-rear + bend} C${L + stretch * 0.32} ${-rear + bend} ${-stretch * 0.46} ${-neck + bend} ${-stretch * 0.23} ${-neck} C${-stretch * 0.08} ${-neck} ${-R * 0.48} ${-R} 0 ${-R} C${R * 0.5523} ${-R} ${R} ${-R * 0.5523} ${R} 0 S${R * 0.5523} ${R} 0 ${R} C${-R * 0.48} ${R} ${-stretch * 0.08} ${neck} ${-stretch * 0.23} ${neck} C${-stretch * 0.46} ${neck + bend} ${L + stretch * 0.32} ${rear + bend} ${L} ${rear + bend} C${L - rear * 0.5523} ${rear + bend} ${L - rear} ${rear * 0.5523 + bend} ${L - rear} ${bend} S${L - rear * 0.5523} ${-rear + bend} ${L} ${-rear + bend}Z"/>`
          cells.forEach((c) => {
            const x = (c.x - blob.x.p) * Math.cos(angle) + (c.y - blob.y.p) * Math.sin(angle), y = -(c.x - blob.x.p) * Math.sin(angle) + (c.y - blob.y.p) * Math.cos(angle)
            if (Math.abs(y) < R * 0.65 && x > -stretch - rear * 0.45 && x < R * 0.7) { c.el.style.color = 'var(--dp-end-text)'; c.el.style.fontWeight = '600' }
          })
        }
      }
    } else {
      this.blob = null
      const selected = (c: EngineCell) => !!b && c.d >= b[0] && c.d <= b[1]
      for (let i = 6; i < 41; i += 7) {
        const a = cells[i], c = cells[i + 1], target = selected(a) && selected(c) ? 1 : 0
        if (!wraps.has(i)) wraps.set(i, { target: 0, time: -10 })
        const s = wraps.get(i)!
        if (s.target !== target) { s.target = target; s.time = this.clock }
      }
      cells.forEach((c) => {
        const s = states.get(c.d) ?? { p: 0, v: 0, e: scalar(0), target: 0, changed: -1 }
        states.set(c.d, s)
        const inside = selected(c), endpoint = c.d === input.start || (!input.pending && c.d === input.end), seed = c.d / DAY_MS, target = inside ? 1 : 0
        if (s.target !== target) { s.target = target; s.changed = this.clock }
        let delay = V * rand(seed, 2) * 0.07
        if (weeks && c.i % 7 < 3 && c.i >= 7) { const wrap = wraps.get(c.i - c.i % 7 - 1); if (wrap && wrap.target === target && this.clock - wrap.time < 0.4) delay += 0.055 + (c.i % 7) * 0.025 }
        const waiting = !reduced && this.clock - s.changed < delay
        if (waiting) moving = true; else moving = spring(s, target, dt, k, damp) || moving
        moving = spring(s.e, endpoint ? 1 : 0, dt, k + 40, damp) || moving
        c.p = clamp(s.p)
        if (c.p > 0.002) shapes += circle(c.x, c.y, r * c.p)
        if (s.e.p > 0.002) points += circle(c.x, c.y, r * clamp(s.e.p))
        if (s.e.p > 0.55) { c.el.style.color = 'var(--dp-end-text)'; c.el.style.fontWeight = '600' }
      })
      for (let i = 0; i < 41; i++) {
        if (i % 7 === 6) continue
        const a = cells[i], c = cells[i + 1], seed = a.d / DAY_MS
        if (!bridges.has(seed)) bridges.set(seed, { p: 0, v: 0, target: 0, changed: -1 })
        const s = bridges.get(seed)!, target = selected(a) && selected(c) ? 1 : 0
        if (s.target !== target) { s.target = target; s.changed = this.clock }
        const delay = V * rand(seed, 5) * (target ? 0.18 : 0.12), waiting = !reduced && this.clock - s.changed < delay
        if (waiting) moving = true; else moving = spring(s, target, dt, k * (0.5 + V * rand(seed, 6) * 0.95), damp * (0.8 + V * (rand(seed, 7) - 0.5) * 0.85)) || moving
        const p = clamp(s.p) * Math.min(a.p, c.p, 1)
        if (p > 0.002) shapes += bridge(a, c, p, r, V, seed)
      }
    }
    this.ranges.innerHTML = shapes
    this.ends.innerHTML = points
    this.raf = moving ? requestAnimationFrame(this.draw) : 0
  }
}
