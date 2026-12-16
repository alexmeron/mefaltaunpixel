/**
 * Liquid Physics 02: the geometry and the simulation of the Switch thumb, ported as is from the reference
 * (switch-reference.html): same outline formulas, same integrator, same constants. The only generalisation is
 * `span`, the distance the drop travels in viewBox units: 78 in the reference (a 168 x 90 box), and
 * (width / height) * 90 - 90 for each Switch size, so every proportion is kept. The physics always runs in the
 * reference's 78-unit space, so a size never changes how the liquid behaves.
 */

export interface LiquidPhysicsParams {
  /** Max bulge of the surface, px. */
  amplitude: number
  /** 0-1. How slowly the surface follows the speed. */
  viscosity: number
  stiffness: number
  damping: number
  mass: number
  /** Speed at which the bulge saturates, px/s. */
  velocityRef: number
  /** 0-100. How long the drop holds on to where it started. */
  adhesion: number
  /** 0-50. Kick when the drop lands. */
  impact: number
  /** 0-100. Surface tension of the ripple and the landing. */
  tension: number
  /** 0-100. How different the rear and the front of the drop are. */
  asymmetry: number
}

/** The live state of one Switch. Mutated in place every frame. */
export interface LiquidState {
  x: number
  v: number
  bulge: number
  bv: number
  filtered: number
  wave: number
  wv: number
  memory: number
  impact: number
  iv: number
  /** The landing kick fires once, when the drop gets near its target. */
  armed: boolean
}

/** Distance the drop travels in the reference's own box. */
export const REFERENCE_SPAN = 78
export const BOX_HEIGHT = 90

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

export const restState = (on: boolean): LiquidState => ({
  x: Number(on), v: 0, bulge: 0, bv: 0, filtered: 0, wave: 0, wv: 0, memory: Number(on), impact: 0, iv: 0, armed: false,
})

/** The reference's draw(): the outline of the drop for the current state. */
export function dropPath(s: LiquidState, p: Pick<LiquidPhysicsParams, 'asymmetry'>, span: number): string {
  const boxWidth = span + BOX_HEIGHT
  const pos = clamp(s.x, 0, 1), center = 45 + span * pos, b = clamp(s.bulge, -38, 38), q = clamp(s.wave, -7, 7)
  const lag = clamp((pos - s.memory) * span, -24, 24), impulse = clamp(s.impact, -6, 9), asym = p.asymmetry / 100
  const intensity = clamp((Math.abs(b) + Math.abs(lag) * 0.6) / 32, 0, 1), points: number[][] = [], n = 72
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n, c = Math.cos(a), sn = Math.sin(a)
    const rear = b >= 0 ? (1 - c) / 2 : (1 + c) / 2, lagRear = lag >= 0 ? (1 - c) / 2 : (1 + c) / 2
    const mid = Math.exp(-Math.pow(sn / 0.42, 2)), shoulder = Math.exp(-Math.pow((Math.abs(sn) - 0.59) / 0.29, 2))
    const rearCurve = b * rear * ((0.48 + 0.29 * asym) * mid - (0.2 + 0.13 * asym) * shoulder)
    const frontCurve = b * (1 - rear) * ((0.1 + 0.12 * (1 - asym)) * mid - 0.04 * shoulder)
    const adhesion = -lag * lagRear * (0.45 + 0.32 * shoulder)
    points.push([
      center + 36 * c + rearCurve + frontCurve + adhesion + q * sn * c * c - impulse * c,
      45 + 36 * sn * (1 - 0.055 * intensity - Math.abs(lag) * 0.0015) + sn * impulse * 0.5 + q * 0.17 * c,
    ])
  }
  const xs = points.map((a) => a[0])
  const shift = Math.min(Math.max(0, 8 - Math.min(...xs)), boxWidth - 8 - Math.max(...xs))
  for (const pt of points) {
    pt[0] += shift
    pt[1] = clamp(pt[1], 8, 82)
    const cx = clamp(pt[0], 45, 45 + span), dx = pt[0] - cx, dy = pt[1] - 45, dist = Math.hypot(dx, dy)
    if (dist > 37) { pt[0] = cx + (dx * 37) / dist; pt[1] = 45 + (dy * 37) / dist }
  }
  const f = (z: number) => z.toFixed(2)
  let d = 'M' + points[0].map(f).join(' ')
  for (let i = 0; i < n; i++) {
    const a = points[(i + n - 1) % n], bb = points[i], c = points[(i + 1) % n], e = points[(i + 2) % n]
    d += ' C' + [bb[0] + (c[0] - a[0]) / 6, bb[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - bb[0]) / 6, c[1] - (e[1] - bb[1]) / 6, c[0], c[1]].map(f).join(' ')
  }
  return d + ' Z'
}

interface StepInput {
  dt: number
  target: number
  dragging: boolean
  dragVelocity: number
  reduced: boolean
}

/** The reference's advance(): one frame of the simulation. Returns true while anything is still moving. */
export function step(s: LiquidState, p: LiquidPhysicsParams, { dt, target, dragging, dragVelocity, reduced }: StepInput): boolean {
  if (reduced) {
    if (!dragging) s.x = target
    s.memory = s.x
    s.v = s.bulge = s.bv = s.filtered = s.wave = s.wv = s.impact = s.iv = 0
    s.armed = false
  } else {
    for (let i = 0; i < 8; i++) {
      const d = dt / 8
      if (!dragging) {
        s.v += (410 * (target - s.x) - 36 * s.v) * d
        s.x += s.v * d
        if (s.x < 0 || s.x > 1) { s.x = clamp(s.x, 0, 1); s.v = 0 }
        if (s.armed && Math.abs(target - s.x) < 0.055) {
          s.iv += p.impact * 0.01 * 440
          s.wv += (target ? 1 : -1) * p.impact * 0.75
          s.armed = false
        }
      }
      const tau = p.adhesion / 1000
      s.memory = tau > 0 ? s.memory + (s.x - s.memory) * (1 - Math.exp(-d / tau)) : s.x
      const speed = (dragging ? dragVelocity : s.v) * REFERENCE_SPAN
      s.filtered += (p.amplitude * Math.tanh(speed / p.velocityRef) - s.filtered) * (1 - Math.exp(-d / (0.006 + p.viscosity * 0.055)))
      s.bv += ((p.stiffness * (s.filtered - s.bulge) - p.damping * s.bv) / p.mass) * d
      s.bulge += s.bv * d
      const t = p.tension / 100
      s.wv += ((p.stiffness * (1.1 + t) * (-s.bv * 0.024 - s.wave) - p.damping * (0.8 + t * 0.6) * s.wv) / p.mass) * d
      s.wave += s.wv * d
      s.iv += (-(260 + 240 * t) * s.impact - (19 + t * 9) * s.iv) * d
      s.impact += s.iv * d
    }
  }
  const idle = !dragging && Math.abs(s.x - target) < 0.0001 && Math.abs(s.v) < 0.001 && Math.abs(s.bulge) < 0.005 &&
    Math.abs(s.bv) < 0.02 && Math.abs(s.impact) < 0.005 && Math.abs(s.wave) < 0.005
  if (idle) {
    s.x = s.memory = target
    s.v = s.bulge = s.bv = s.filtered = s.wave = s.wv = s.impact = s.iv = 0
  }
  return !idle
}
