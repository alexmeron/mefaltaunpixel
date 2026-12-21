import type { MagmaActivityAppearance } from './Activity.defaults'

/**
 * The particle engine of Activity: pure math and canvas drawing, no React and no DOM beyond the canvas it is
 * handed. A port of the reference, untouched: the same points, the same motion, the same three formations.
 */
const TAU = 2 * Math.PI
export const mix = (a: number, b: number, f: number) => a + (b - a) * f
export const clamp = (n: number) => Math.min(1, Math.max(0, n))
export const smooth = (n: number) => { n = clamp(n); return n * n * (3 - 2 * n) }

interface Point { a: number; b: number; k: number; r: number; extra: boolean }

function layer(N: number, offset: number): Point[] {
  return Array.from({ length: N }, (_, j) => {
    const a = j * 2.399963 + offset
    const b = Math.acos(1 - 2 * (j + 0.5) / N)
    const k = (Math.sin(j * 78.23 + offset) * 43758.5453) % 1
    return { a, b, k, r: Math.sqrt((j + 0.5) / N), extra: offset !== 0 }
  })
}
// The same 65 points remain visible. Finer particles come into focus as the cloud grows.
const core = layer(65, 0)
const points = core.concat(layer(425, 1.71))

export interface SwarmFrame {
  /** Animation clock, in seconds. */
  t: number
  /** Expansion, 0 collapsed to 1 expanded. */
  f: number
  /** Side of the square the swarm is drawn in, in CSS px. */
  size: number
  /** 0 Swarm → 1 Hollow, continuous. */
  hollow: number
  /** 0 → 1 Core, continuous. */
  nucleus: number
  appearance: MagmaActivityAppearance
  dark: boolean
}

export function drawSwarm(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, { t, f, size, hollow, nucleus, appearance, dark }: SwarmFrame) {
  const ratio = Math.min(3, Math.max(2, devicePixelRatio || 1))
  const scale = Math.ceil(size * ratio / 16) * 16
  if (canvas.width !== scale || canvas.height !== scale) canvas.width = canvas.height = scale
  ctx.setTransform(scale / size, 0, 0, scale / size, 0, 0)
  ctx.clearRect(0, 0, size, size)
  // Reduce the density at small sizes, keeping the original points visible throughout.
  const fine = smooth((f - 0.16) / 0.84) * mix(0.55, 1, clamp((size - 75) / 62))
  const e = mix(0.96, 0.84, f)
  const arr = (f > 0.07 ? points : core).map(({ a, b, k, r, extra }) => {
    // Keep the Organic distribution, but move the poles as well as the equator.
    const u = a + t * 0.91 + 0.36 * Math.sin(b * 3 + t * 1.1) * e
    const v = b + 0.23 * Math.sin(a * 2 + t * 0.89) * e
    const rad = (0.48 + 0.23 * r) * (0.94 + 0.115 * Math.sin(t * 1.6 + a * 2 + b * 3) * e) + 0.04 * k
    let X = rad * Math.sin(v) * Math.cos(u)
    let Y = rad * Math.cos(v)
    let Z = rad * Math.sin(v) * Math.sin(u)
    const tilt = 0.62 * Math.sin(t * 0.91) + 0.28
    ;[Y, Z] = [Y * Math.cos(tilt) - Z * Math.sin(tilt), Z * Math.cos(tilt) + Y * Math.sin(tilt)]
    const roll = 0.43 * t
    ;[X, Y] = [X * Math.cos(roll) - Y * Math.sin(roll), X * Math.sin(roll) + Y * Math.cos(roll)]
    // Preserve the original motion; redistribute projected particles into an irregular annulus.
    const angle = Math.atan2(Y, X)
    const radial = Math.hypot(X, Y)
    const inner = 0.345 + 0.028 * Math.sin(angle * 3 + t * 0.85) + 0.02 * Math.cos(angle * 2 - t * 0.62)
    const outer = 0.72 + 0.035 * Math.sin(angle * 3 - t * 0.7) + 0.028 * Math.cos(angle * 5 + t * 0.45)
    const rr = Math.sqrt(inner * inner + (outer * outer - inner * inner) * clamp((radial / 0.76) ** 2))
    const h = smooth(hollow)
    X = mix(X, Math.cos(angle) * rr, h)
    Y = mix(Y, Math.sin(angle) * rr, h)
    // Core: a stable subset of the same particles migrates into a living nucleus.
    const o = smooth(nucleus)
    if (Math.abs(k) < 0.26) {
      const coreRadius = 0.065 + 0.19 * clamp(radial / 0.76)
      const breath = 1 + 0.09 * Math.sin(t * 1.25 + angle * 2)
      const drift = 0.055 * Math.sin(t * 0.8 + angle * 3)
      X = mix(X, Math.cos(angle + drift) * coreRadius * breath, o)
      Y = mix(Y, Math.sin(angle + drift) * coreRadius * breath, o)
    }
    // Slowly drifting low-density pockets in the particle cloud.
    const field = 0.62 * Math.sin(3.8 * X + 2.7 * Y - 1.6 * Z + t * 0.32) + 0.38 * Math.cos(4.5 * Z - 3.1 * Y + t * 0.21)
    const q = Math.max(0, Math.min(1, (field - 0.05) / 0.72))
    const density = 1 - 0.78 * q * q * (3 - 2 * q)
    return { X, Y, Z, k, density, extra }
  }).sort((p, q) => p.Z - q.Z)

  const volcanic = appearance === 'volcanic'
  const nuc = smooth(nucleus)
  for (const { X, Y, Z, k, density, extra } of arr) {
    const depth = clamp((Z + 0.75) / 1.5)
    const shade = dark ? Math.round(128 + 124 * depth) : Math.round(13 + 92 * (1 - depth))
    if (volcanic) {
      // Stable volcanic pigments, with a slow thermal field and warmer nucleus.
      const heat = clamp(0.5 + 0.5 * Math.sin(5 * X - 3 * Y + 2 * Z + t * 0.55))
      const pigment = Math.abs(k)
      const hot = smooth((heat - 0.25) / 0.75)
      const ember = pigment > 0.69 ? 1 : pigment > 0.56 ? 0.65 : 0
      const centerHeat = Math.abs(k) < 0.26 ? nuc * 0.94 : 0
      const warmth = Math.max(ember * (0.68 + 0.32 * hot), centerHeat)
      const gray = dark ? shade : Math.round(22 + 100 * (1 - depth))
      const lava = [mix(196, 255, hot), mix(65, 153, hot), mix(17, 70, hot)]
      const rgb = lava.map((c) => Math.round(mix(gray, c, warmth)))
      ctx.fillStyle = `rgb(${rgb.join(',')})`
    } else {
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`
    }
    ctx.globalAlpha = (0.46 + 0.53 * depth) * density * (extra ? fine : 1)
    const radius = mix(0.625, extra ? 0.98 : 1.14, clamp((size - 24) / 112)) * (0.78 + 0.46 * depth + 0.1 * k)
    ctx.beginPath()
    ctx.arc(size * (0.5 + X * 0.582), size * (0.5 + Y * 0.582), radius, 0, TAU)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}
