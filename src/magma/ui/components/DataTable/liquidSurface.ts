const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export interface SurfaceInput {
  liquid: boolean
  tension: number
  viscosity: number
  selected: ReadonlySet<number>
  /** A row is being dragged: the loop keeps running so the surface follows the rows around it. */
  dragging: boolean
}

interface Spring { p: number; v: number }

/**
 * The liquid selection: one spring per row, drawn as one SVG path per row that melts into its selected neighbours.
 * It owns its springs for the life of the table, so a re-render never resets position or velocity, and a spring
 * interrupted by a new selection simply continues toward its new target.
 */
export class LiquidSurface {
  private springs = new Map<number, Spring>()
  private raf = 0
  private last = 0

  private body: HTMLElement
  private svg: SVGSVGElement
  private read: () => SurfaceInput

  constructor(body: HTMLElement, svg: SVGSVGElement, read: () => SurfaceInput) {
    this.body = body
    this.svg = svg
    this.read = read
  }

  wake() {
    if (this.raf) return
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.tick)
  }

  destroy() {
    cancelAnimationFrame(this.raf)
    this.raf = 0
  }

  /** Forgets the rows that no longer exist. */
  prune(ids: ReadonlySet<number>) {
    for (const id of this.springs.keys()) if (!ids.has(id)) this.springs.delete(id)
  }

  private tick = (now: number) => {
    const { liquid, tension, viscosity, selected, dragging } = this.read()
    const dt = Math.min(0.032, (now - this.last) / 1000)
    this.last = now
    const rows = Array.from(this.body.querySelectorAll<HTMLElement>('[data-row]'))
    const snap = reduced() || !liquid
    const stiffness = 180 + tension * 2
    const damping = 12 + viscosity * 0.27
    let moving = dragging
    const top = this.body.getBoundingClientRect().top
    const shapes: { y: number; h: number; p: number }[] = []

    for (const row of rows) {
      const id = +(row.dataset.id ?? 0)
      const target = +selected.has(id)
      const s = this.springs.get(id) ?? { p: target, v: 0 }
      this.springs.set(id, s)
      if (snap) { s.p = target; s.v = 0 }
      else {
        const steps = Math.max(1, Math.ceil(dt / 0.004))
        for (let i = 0; i < steps; i++) {
          s.v += (stiffness * (target - s.p) - damping * s.v) * dt / steps
          s.p += s.v * dt / steps
        }
        // A deselected row settles at exactly zero, so no trace of its surface is left.
        if (!target && Math.abs(s.p) < 0.02 && Math.abs(s.v) < 0.05) { s.p = 0; s.v = 0 }
        moving ||= Math.abs(s.p - target) > 0.001 || Math.abs(s.v) > 0.01
      }
      moving ||= row.getAnimations().some((a) => a.playState === 'running')
      // Visual position: the surface follows rows that are sliding to their place.
      const r = row.getBoundingClientRect()
      if (!row.hasAttribute('data-dragging')) shapes.push({ y: r.top - top, h: r.height, p: clamp(s.p, 0, 1.07) })
    }

    const w = this.body.clientWidth
    this.svg.setAttribute('viewBox', `0 0 ${w} ${Math.max(1, this.body.clientHeight)}`)
    this.svg.innerHTML = liquid ? this.paths(shapes.sort((a, b) => a.y - b.y), w) : ''
    this.raf = moving ? requestAnimationFrame(this.tick) : 0
  }

  private paths(shapes: { y: number; h: number; p: number }[], w: number) {
    return shapes.map((e, i) => {
      if (e.p < 0.003) return ''
      const prev = shapes[i - 1]
      const next = shapes[i + 1]
      const full = Math.min(e.p, 1)
      const tl = prev && Math.abs(prev.y + prev.h - e.y) < 5 ? Math.min(e.p, prev.p, 1) : 0
      const bl = next && Math.abs(e.y + e.h - next.y) < 5 ? Math.min(e.p, next.p, 1) : 0
      const x = 5 + (1 - full) * 24
      const R = w - x
      const t = e.y + 2 + (1 - full) * e.h * 0.3 - tl * 3
      const b = e.y + e.h - 2 - (1 - full) * e.h * 0.3 + bl * 3
      const rt = 9 * (1 - tl), rb = 9 * (1 - bl)
      const nt = tl * (1 - tl) * 15, nb = bl * (1 - bl) * 15
      const d = `M${x + rt + nt} ${t} H${R - rt - nt} Q${R - nt} ${t} ${R} ${t + rt + nt} L${R} ${b - rb - nb} Q${R - nb} ${b} ${R - rb - nb} ${b} H${x + rb + nb} Q${x + nb} ${b} ${x} ${b - rb - nb} L${x} ${t + rt + nt} Q${x + nt} ${t} ${x + rt + nt} ${t}Z`
      return `<path d="${d}" opacity="${Math.min(1, e.p * 1.6)}"/>`
    }).join('')
  }
}
