// Pure helpers of the Slider: constants, value maths and the SVG path of the liquid edges. No React, no DOM.

/** Pointer travel (px) before a press becomes a drag. */
export const CLICK_THRESHOLD = 3
/** Rubber band: resistance grows smoothly (tanh) with the distance dragged past an end. */
export const RUBBER_SCALE = 90
/** Gap (px) kept between the handle and the label / value text. */
export const HANDLE_BUFFER = 10
/** A press this close (px) to a range edge grabs that edge; farther inside the interval grabs the whole range. */
export const EDGE_GRAB = 14
/** Speed of the pointer while Shift is held. */
export const PRECISION = 0.1

export const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

export function decimalsOf(n: number) {
  const [, fraction = ''] = String(n).split('.')
  return fraction.length
}

export type Points = [number, number]
export type Which = 'a' | 'b'
export type Target = Which | 'both'
export type Edge = { b: number; t: number; s: number } | null

export interface Gesture {
  pointerId: number
  startX: number
  startY: number
  left: number
  width: number
  isDrag: boolean
  target: Target
  startA: number
  startB: number
  /** Relative mapping: value at the anchor pointer position, and the pointer position. */
  anchorX: number
  anchorRaw: number
  factor: number
  /** Current unclamped value under the (scaled) pointer. */
  raw: number
  /** Value under the pointer when the drag began (for dragging a whole range). */
  raw0: number
}

/** Four anchors down the edge, joined by a smooth (Catmull-Rom) cubic spline. A null edge is a straight line. */
export function edgeAnchors(x: number, edge: Edge) {
  return edge ? [x, x + edge.b * 1.1 + edge.s, x + edge.t * 1.2 - edge.s * 0.8, x] : [x, x, x, x]
}
export function curves(xs: number[], ys: number[]) {
  let d = ''
  for (let i = 0; i < 3; i++) {
    const prev = Math.max(i - 1, 0)
    const next = Math.min(i + 2, 3)
    d += `C${xs[i] + (xs[i + 1] - xs[prev]) / 6} ${ys[i] + (ys[i + 1] - ys[prev]) / 6} ${xs[i + 1] - (xs[next] - xs[i]) / 6} ${ys[i + 1] - (ys[next] - ys[i]) / 6} ${xs[i + 1]} ${ys[i + 1]}`
  }
  return d
}
export type Locks = [boolean, boolean]

export function buildPath(left: [number, Edge], right: [number, Edge], h: number) {
  const ys = [0, h / 3, (h * 2) / 3, h]
  const r = edgeAnchors(right[0], right[1])
  const l = edgeAnchors(left[0], left[1])
  return `M${l[0]} 0H${r[0]}${curves(r, ys)}H${l[3]}${curves([...l].reverse(), [...ys].reverse())}Z`
}
