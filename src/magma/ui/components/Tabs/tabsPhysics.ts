/**
 * Tabs: the geometry and the motion of the indicator, ported as is from the reference (tabs-reference.html):
 * same formulas, same constants, same curves. Nothing here touches the DOM.
 */

export type TabsVariant = 'pill' | 'segmented' | 'underline'

export interface TabsParams {
  /** Milliseconds. */
  duration: number
  /** 0-100. How long the rear of the indicator holds on. */
  adhesion: number
  /** 0-100. How much the indicator stretches. */
  residue: number
  /** 0-100. How freely the rear lets go. */
  release: number
  /** 5-100. Thickness of the neck (pill and segmented). */
  neck: number
  /** 0-100. Overshoot when it lands. */
  elasticity: number
  /** 0-10 px. Wave height (underline). */
  amplitude: number
  /** 0.2-2.5. Wave frequency (underline). */
  frequency: number
  /** 0.1-1. How fast the wave dies out (underline). */
  decay: number
}

/** `rigid`: both edges travel together on one curve, so the indicator slides without stretching (standard motion). */
export type TabsTuning = TabsParams & { rigid?: boolean }

/** The indicator at one instant: left and right edge, power of the deformation, direction and wave phase. */
export interface TabsShape { l: number; r: number; p: number; dir: 1 | -1; phase: number }

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (t: number) => { t = clamp(t); return t * t * (3 - 2 * t) }

/** Parameter order of the reference's presets. */
export const TABS_PARAM_KEYS = ['duration', 'adhesion', 'residue', 'release', 'neck', 'elasticity', 'amplitude', 'frequency', 'decay'] as const

const row = (v: number[]): TabsParams => Object.fromEntries(TABS_PARAM_KEYS.map((k, i) => [k, v[i]])) as unknown as TabsParams

export type TabsPresetId = 'silk' | 'magma'

/** Silk and Magma, per variant, as in the reference. */
export const TABS_PRESETS: Record<TabsVariant, Record<TabsPresetId, TabsParams>> = {
  pill: { silk: row([330, 15, 12, 35, 34, 10, 3, 0.8, 0.85]), magma: row([480, 32, 32, 52, 17, 18, 3, 0.8, 0.85]) },
  segmented: { silk: row([250, 10, 12, 30, 65, 8, 3, 0.8, 0.85]), magma: row([350, 28, 27, 42, 58, 20, 3, 0.8, 0.85]) },
  underline: { silk: row([290, 10, 10, 30, 35, 6, 1.5, 0.6, 0.95]), magma: row([380, 18, 20, 50, 24, 12, 3, 0.8, 0.85]) },
}

/** The reference's draw(): the SVG path of the indicator, and the clip of the inverted labels. */
export function indicatorPath(variant: TabsVariant, cfg: TabsParams, shape: TabsShape, W: number, H: number) {
  let { l, r } = shape
  const { p, dir, phase } = shape
  l = clamp(l, 4, W - 8)
  r = clamp(r, l + 3, W - 4)
  const w = r - l, h = (H - 8) / 2, cy = H / 2
  const X = (x: number) => (dir > 0 ? l + x : r - x)
  const P = (x: number, y: number) => `${X(x).toFixed(2)} ${(cy + y).toFixed(2)}`
  const k = 0.55228475
  let d = ''
  if (variant === 'underline') {
    const y = H - 3.5
    const left = l + 3, right = r - 3, width = right - left
    const A = cfg.amplitude * p
    const height = (u: number) => {
      const q = dir === 1 ? u : 1 - u
      const wave = Math.sin((q - 0.5) * Math.PI * 2 * cfg.frequency - phase)
      const envelope = 0.22 + 0.78 * Math.sin(Math.PI * u)
      return y - A * wave * envelope
    }
    const n = 20
    d = `M ${left} ${height(0)}`
    for (let i = 0; i < n; i++) {
      const a = i / n, b = (i + 1) / n, eps = 0.0001
      const slope = (u: number) => (height(clamp(u + eps)) - height(clamp(u - eps))) / (u === 0 || u === 1 ? eps : 2 * eps)
      const dx = width / n
      d += ` C ${left + a * width + dx / 3} ${height(a) + slope(a) / (3 * n)} ${left + b * width - dx / 3} ${height(b) - slope(b) / (3 * n)} ${left + b * width} ${height(b)}`
    }
    return d
  }
  const seg = variant === 'segmented'
  const power = clamp(p)
  const liquid = (power * cfg.release) / 100
  const a = seg ? h - power * 0.75 - liquid * 1.6 : h * (1 - power * (0.76 - (0.58 * cfg.residue) / 100))
  const b = seg ? h - power * 0.75 : h * (1 - power * 0.025)
  const ra = Math.min(seg ? 11 : a, w / 2, a), rb = Math.min(seg ? 11 : b, w / 2, b)
  const waist = seg ? h - power * 0.75 - liquid * 5 * (1.3 - cfg.neck / 130) : h * (1 - power * (1 - cfg.neck / 100))
  const mid = ra + (w - ra - rb) * (seg ? 0.37 : 0.3)
  const bend = seg ? liquid * 5.8 : 0
  d = [
    `M${P(ra, -a)}`,
    `C${P(mix(ra, mid, 0.52), -a)} ${P(mix(ra, mid, 0.63), -waist)} ${P(mid, -waist)}`,
    `C${P(mix(mid, w - rb, 0.39), -waist)} ${P(mix(mid, w - rb, 0.58), -b)} ${P(w - rb, -b)}`,
    `C${P(w - rb + k * rb, -b)} ${P(w, -b + rb - k * rb)} ${P(w, -b + rb)}`,
    `L${P(w, b - rb)}`,
    `C${P(w, b - rb + k * rb)} ${P(w - rb + k * rb, b)} ${P(w - rb, b)}`,
    `C${P(mix(mid, w - rb, 0.58), b)} ${P(mix(mid, w - rb, 0.39), waist)} ${P(mid, waist)}`,
    `C${P(mix(ra, mid, 0.63), waist)} ${P(mix(ra, mid, 0.52), a)} ${P(ra, a)}`,
    `C${P(ra - k * ra, a)} ${P(0, a - ra + k * ra)} ${P(0, a - ra)}`,
    `C${P(0, (a - ra) * 0.45)} ${P(bend, (a - ra) * 0.45)} ${P(bend, 0)}`,
    `C${P(bend, -(a - ra) * 0.45)} ${P(0, -(a - ra) * 0.45)} ${P(0, -a + ra)}`,
    `C${P(0, -a + ra - k * ra)} ${P(ra - k * ra, -a)} ${P(ra, -a)}Z`,
  ].join(' ')
  return d
}

/** Whether the run is still going at `raw` (elapsed / duration). The underline's wave rings on past the move. */
export const runLength = (variant: TabsVariant) => (variant === 'underline' ? 1.45 : 1)

/** The reference's tick(): the indicator `raw` of the way through a move from `src` to `dst`. */
export function indicatorFrame(variant: TabsVariant, cfg: TabsTuning, src: TabsShape, dst: { l: number; r: number }, raw: number): TabsShape {
  const delta = (dst.l + dst.r - src.l - src.r) / 2
  const dir: 1 | -1 = delta >= 0 ? 1 : -1
  const travel = Math.min(1, Math.abs(delta) / 90)
  const t = clamp(raw)
  let l: number, r: number, p: number, phase = 0
  const spring = Math.sin(t * Math.PI * 2.7) * Math.sin(t * Math.PI) * cfg.elasticity * 0.105 * travel
  if (variant === 'segmented') {
    const ease = 1 - (1 - t) ** 3.55
    const wave = Math.sin(Math.PI * t ** 0.73) * (1 - t) ** 0.48 * travel
    const extra = cfg.residue * wave
    const rear = cfg.rigid ? ease : 1 - (1 - t) ** (3.55 - cfg.adhesion * 0.0135)
    const impact = Math.sin(Math.PI * clamp((t - 0.53) / 0.47)) * cfg.elasticity * 0.045 * travel
    l = mix(src.l, dst.l, dir > 0 ? rear : ease) - (dir > 0 ? extra : 0) + dir * spring + impact
    r = mix(src.r, dst.r, dir < 0 ? rear : ease) + (dir < 0 ? extra : 0) + dir * spring - impact
    p = clamp(wave + src.p * (1 - t) ** 5)
  } else if (variant === 'underline') {
    const ease = 1 - (1 - t) ** 3.6
    const delay = cfg.adhesion * 0.0018
    const rear = cfg.rigid ? ease : 1 - (1 - clamp((t - delay) / (1 - delay))) ** (3.6 - cfg.release * 0.012)
    const stretch = Math.sin(Math.PI * t ** 0.8) * (1 - t) ** 0.65 * travel * cfg.residue * 0.45
    const inertialShift = spring * 0.45
    l = mix(src.l, dst.l, dir > 0 ? rear : ease) - (dir > 0 ? stretch : 0) + dir * inertialShift
    r = mix(src.r, dst.r, dir < 0 ? rear : ease) + (dir < 0 ? stretch : 0) + dir * inertialShift
    const rise = smooth(raw / 0.24)
    const fade = Math.exp(-Math.max(0, raw - 0.27) * (1.3 + cfg.decay * 2.25))
    const residual = 1 - smooth((raw - 1.05) / 0.4)
    p = clamp((rise * fade * travel + src.p * Math.exp(-raw * 8)) * residual)
    phase = -0.45 + raw * Math.PI * 1.45
    if (src.p > 0.01) phase = mix(src.phase, phase, smooth(raw / 0.22))
  } else {
    const head = 1 - (1 - t) ** 3.8
    const hold = cfg.adhesion * 0.0065
    const rear = smooth((t - hold) / (1 - hold))
    const tail = cfg.rigid ? head : mix(1 - (1 - t) ** 1.8, rear, cfg.release / 100)
    l = mix(src.l, dst.l, dir > 0 ? tail : head) + dir * spring * 0.35
    r = mix(src.r, dst.r, dir > 0 ? head : tail) + dir * spring * 0.35
    const width = mix(src.r - src.l, dst.r - dst.l, head)
    p = clamp((r - l - width) / Math.max(28, width * 0.65) + src.p * (1 - t) ** 5)
  }
  return { l, r, p, dir, phase }
}

/** The reference's pointermove while dragging the indicator. `v` is the pointer's last movement in px, `dx` the total. */
export function dragShape(variant: TabsVariant, current: TabsShape, src: TabsShape, dx: number, v: number, W: number): TabsShape {
  const w = src.r - src.l
  const l = clamp(src.l + dx, 4, W - 4 - w)
  const dir = (v === 0 ? current.dir : Math.sign(v)) as 1 | -1
  if (variant === 'underline') {
    return { l, r: l + w, p: mix(current.p, clamp(Math.abs(v) / 10) * 0.75, 0.28), dir, phase: Math.abs(dx) * 0.025 }
  }
  return { l, r: l + w, p: clamp(Math.abs(v) / 12) * 0.8, dir, phase: current.phase }
}
