export const clamp = (v: number) => Math.max(0, Math.min(1, v))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (t: number) => { t = clamp(t); return t * t * (3 - 2 * t) }
export const spring = (t: number, damping = 6, frequency = 10) =>
  1 - Math.exp(-damping * t) * (Math.cos(frequency * t) + (damping / frequency) * Math.sin(frequency * t))

const pathFromPoints = (points: number[][]) => {
  const n = points.length
  let d = `M${points[0].join(' ')}`
  for (let i = 0; i < n; i++) {
    const a = points[(i - 1 + n) % n], b = points[i], c = points[(i + 1) % n], e = points[(i + 2) % n]
    d += ` C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, ...c].join(' ')}`
  }
  return `${d}Z`
}

/** The check: fixed geometry, revealed by dash offset. Only the mixed state bends it (morph 0 = dash, 1 = check). */
export const markPath = (m: number) =>
  `M${mix(6.5, 6.1, m)} ${mix(12, 12.3, m)}L${mix(12, 10.3, m)} ${mix(12, 16.3, m)}L${mix(17.5, 18.1, m)} ${mix(12, 7.9, m)}`

/** The liquid fill: a rippling disc that grows from the contact point (cx, cy) until it covers the box. */
export function liquidPath(f: number, cx: number, cy: number, t: number, amplitude: number) {
  const radius = Math.max(Math.hypot(cx, cy), Math.hypot(24 - cx, cy), Math.hypot(cx, 24 - cy), Math.hypot(24 - cx, 24 - cy)) + 2
  const points: number[][] = []
  for (let j = 0; j < 28; j++) {
    const a = (j / 28) * Math.PI * 2
    const ripple = Math.sin(a * 3 + t * 5.2) * 0.19 + Math.sin(a * 2 - t * 4.3) * 0.14 + Math.cos(a * 5 + t * 3.1) * 0.055
    const rad = radius * f * (1 + ((ripple * amplitude) / 100) * Math.sin(Math.PI * f))
    points.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad])
  }
  return pathFromPoints(points)
}
