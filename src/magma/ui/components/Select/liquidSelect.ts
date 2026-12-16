import { SELECT_DEFAULTS } from './Select.defaults'

const clamp = (x: number) => Math.min(1, Math.max(0, x))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** Runs fn(t) with t going 0 -> 1 over ms. Returns the cancel function. */
export function tween(ms: number, fn: (t: number) => void) {
  let id = 0
  const begin = performance.now()
  const run = (now: number) => {
    const t = ms ? clamp((now - begin) / ms) : 1
    fn(t)
    if (t < 1) id = requestAnimationFrame(run)
  }
  run(begin)
  return () => cancelAnimationFrame(id)
}

export interface Physics {
  preset: 'flat' | 'soft' | 'magma'
  liquid: boolean
  stretch: number
  viscosity: number
  elasticity: number
  maxStretch: number
  maxLateral: number
}

/**
 * Highlight geometry at progress t, moving from (y, h) to (target, H).
 * Returns [top, height, deformation 0..1, direction]. The reference's formulas, untouched;
 * the soft caps (6px, 1.5px) are the only values lifted into SELECT_DEFAULTS.
 */
export function geometry(cfg: Physics, t: number, y: number, h: number, target: number, H: number, power: number): [number, number, number, number] {
  const dir = target >= y ? 1 : -1
  const travel = Math.min(1, Math.abs(target - y) / 38)
  if (!cfg.liquid) return [mix(y, target, 1 - (1 - t) ** 3.5), H, 0, dir]
  if (cfg.preset !== 'magma') {
    const ease = 1 - (1 - t) ** (4.2 - cfg.viscosity * 0.013)
    const wave = Math.sin(Math.PI * t ** 0.74) * (1 - t) ** 0.48
    const base = mix(h, H, ease)
    const height = Math.min(H + cfg.maxStretch, base + Math.min(cfg.maxStretch, wave * cfg.stretch * 0.46 * travel))
    const shift = Math.sin(t * Math.PI * 2.35) * Math.sin(t * Math.PI) * cfg.elasticity * 0.035 * dir
    return [mix(y, target, ease) - (dir > 0 ? height - base : 0) + shift, height, clamp(wave * travel + power * (1 - t) ** 5), dir]
  }
  const head = 1 - (1 - t) ** 4
  const lag = cfg.stretch * 0.0026
  const tail = 1 - (1 - clamp((t - lag) / (1 - lag))) ** (2.9 - cfg.viscosity * 0.012)
  const shift = Math.sin(t * Math.PI * 2.7) * Math.sin(t * Math.PI) * cfg.elasticity * 0.08 * dir
  const top = mix(y, target, dir > 0 ? tail : head) + shift
  const bottom = mix(y + h, target + H, dir > 0 ? head : tail) + shift
  const height = Math.min(H + cfg.stretch * 0.9, bottom - top)
  return [dir > 0 ? bottom - height : top, height, clamp((height - H) / Math.max(20, H * 0.85) + power * (1 - t) ** 4), dir]
}

/** SVG path of the highlight: a rounded rectangle whose sides bulge towards the travel direction. */
export function highlightPath(cfg: Physics, width: number, y: number, h: number, p: number, dir: number) {
  const R = width - 1
  const T = y + 1
  const B = y + h - 1
  const M = dir > 0 ? T + h * 0.39 : B - h * 0.39
  const d = cfg.preset === 'magma' ? Math.min((R + 1) * 0.18, p * cfg.stretch * 0.52) : Math.min(cfg.maxLateral, p * cfg.stretch * 0.105)
  const r = R - d
  const l = 1 + d
  const k = 9 * 0.55228475
  return `M10 ${T} H${R - 9} C${R - 9 + k} ${T} ${R} ${T + 9 - k} ${R} ${T + 9}
 C${R} ${mix(T + 9, M, 0.52)} ${r} ${mix(T + 9, M, 0.7)} ${r} ${M}
 C${r} ${mix(M, B - 9, 0.28)} ${R} ${mix(M, B - 9, 0.55)} ${R} ${B - 9}
 C${R} ${B - 9 + k} ${R - 9 + k} ${B} ${R - 9} ${B} H10
 C${10 - k} ${B} 1 ${B - 9 + k} 1 ${B - 9}
 C1 ${mix(B - 9, M, 0.55)} ${l} ${mix(B - 9, M, 0.73)} ${l} ${M}
 C${l} ${mix(M, T + 9, 0.32)} 1 ${mix(M, T + 9, 0.55)} 1 ${T + 9}
 C1 ${T + 9 - k} ${10 - k} ${T} 10 ${T}Z`
}

/** SVG path of the liquid bridge between trigger and menu while it opens. */
export function bridgePath(soft: boolean, p: number, width: number) {
  const m = width / 2
  const a = width * (soft ? 0.2 - 0.12 * p : 0.4 - 0.27 * p)
  const n = a * (1 - p) ** 1.6
  return `M${m - a} 5 C${m - a} 11 ${m - n} 9 ${m - n} 14 C${m - n} 19 ${m - a} 17 ${m - a} 23 L${m + a} 23 C${m + a} 17 ${m + n} 19 ${m + n} 14 C${m + n} 9 ${m + a} 11 ${m + a} 5Z`
}

export const MAX_DEFAULTS = { maxStretch: SELECT_DEFAULTS.maxStretch, maxLateral: SELECT_DEFAULTS.maxLateralDeformation }
