// The Slider's rules as pure functions: how a value maps to a percentage, which edge a press grabs, what a drag or a key does.
// No React, no DOM and no motion values, so each rule can be tested on its own. `Slider.tsx` wires them to the pointer and the fills.
import { MAX_STRETCH } from './liquid'
import { EDGE_GRAB, RUBBER_SCALE, clamp, decimalsOf, type Gesture, type Locks, type Points, type Target, type Which } from './sliderGeometry'

/** The value axis of one slider: where `min` to `max` sits on a 0-100 scale and how raw values snap to the step. */
export interface Scale {
  min: number
  max: number
  step: number
  span: number
  /** Where a bipolar slider starts: zero, kept inside the range. */
  origin: number
  originPct: number
  decimals: number
  percentOf: (value: number) => number
  snap: (raw: number) => number
}

export function makeScale(min: number, max: number, step: number): Scale {
  const decimals = Math.max(decimalsOf(step), decimalsOf(min))
  const span = max - min || 1
  const origin = clamp(0, min, max)
  const percentOf = (v: number) => clamp(((v - min) / span) * 100, 0, 100)
  const snap = (raw: number) => clamp(Number((Math.round((raw - min) / step) * step + min).toFixed(decimals)), min, max)
  return { min, max, step, span, origin, originPct: percentOf(origin), decimals, percentOf, snap }
}

/** Positions (in %) of the guide ticks: one per step when there are few, otherwise every 10 %. */
export function tickPositions({ min, max, step }: Pick<Scale, 'min' | 'max' | 'step'>): number[] {
  const stepCount = Math.round((max - min) / step)
  const tickCount = stepCount > 0 && stepCount <= 20 ? stepCount : 10
  return Array.from({ length: tickCount - 1 }, (_, i) => ((i + 1) * 100) / tickCount)
}

/** The raw value under the pointer, from where the track starts and how wide it is. */
export const valueAt = (clientX: number, g: Pick<Gesture, 'left' | 'width'>, s: Pick<Scale, 'min' | 'span'>) =>
  s.min + ((clientX - g.left) / (g.width || 1)) * s.span

/** Rubber band: resistance grows smoothly (tanh) with the distance dragged past an end. Zero when it is off. */
export function rubberStretch(over: number, g: Pick<Gesture, 'width'>, s: Pick<Scale, 'span'>, enabled: boolean) {
  if (!enabled || !over) return 0
  const pastPx = Math.abs(over / s.span) * g.width
  return Math.sign(over) * MAX_STRETCH * Math.tanh(pastPx / RUBBER_SCALE)
}

/** Which edge a press grabs: a single handle always; in a range the edge it lands outside of, the near one, or the whole interval. */
export function pickTarget(
  value: number, clientX: number, g: Pick<Gesture, 'left' | 'width'>,
  { range, a, b }: { range: boolean; a: number; b: number }, s: Pick<Scale, 'min' | 'span'>,
): Target {
  if (!range) return 'a'
  if (value <= a) return 'a'
  if (value >= b) return 'b'
  const px = clientX - g.left
  const toA = Math.abs(px - ((a - s.min) / s.span) * g.width)
  const toB = Math.abs(px - ((b - s.min) / s.span) * g.width)
  if (Math.min(toA, toB) <= EDGE_GRAB) return toA <= toB ? 'a' : 'b'
  return 'both'
}

/** What the current pointer value does to the slider: the stepped values to commit, how far past an end it is, and where the fills sit. */
export function resolveDrag(g: Gesture, range: boolean, s: Scale) {
  let nextA = g.startA
  let nextB = g.startB
  let over = 0
  let fillTo: [number, number]
  if (g.target === 'both') {
    const shift = g.raw - g.raw0
    const clamped = clamp(shift, s.min - g.startA, s.max - g.startB)
    over = shift - clamped
    fillTo = [g.startA + clamped, g.startB + clamped]
    const stepped = Math.round(clamped / s.step) * s.step
    nextA = s.snap(g.startA + stepped)
    nextB = s.snap(g.startB + stepped)
  } else {
    over = g.raw - clamp(g.raw, s.min, s.max)
    const bounded = g.target === 'a' ? clamp(g.raw, s.min, range ? g.startB : s.max) : clamp(g.raw, g.startA, s.max)
    fillTo = g.target === 'a' ? [bounded, g.startB] : [g.startA, bounded]
    if (g.target === 'a') nextA = s.snap(bounded)
    else nextB = s.snap(bounded)
  }
  return { nextA, nextB, over, fillTo }
}

/** A plain click: the edge that goes to the pointer, where it lands and its fill percentage. A press on the whole interval does nothing. */
export function resolveClick(g: Gesture, clientX: number, range: boolean, s: Scale) {
  if (g.target === 'both') return null
  const value = s.snap(valueAt(clientX, g, s))
  const edge: Which = g.target
  const bounded = edge === 'a' ? clamp(value, s.min, range ? g.startB : s.max) : clamp(value, g.startA, s.max)
  return { edge, bounded, to: s.percentOf(bounded) }
}

/** The key presses that change a value; a locked value ignores all of them. */
export const isValueKey = (key: string) => key.startsWith('Arrow') || key.startsWith('Page') || key === 'Home' || key === 'End'

/** The value a key press moves to (already inside its limits), or undefined when the key does nothing. */
export function nextByKey(
  key: string, shiftKey: boolean, which: Which, { range, a, b }: { range: boolean; a: number; b: number }, s: Scale,
): number | undefined {
  const cur = which === 'a' ? a : b
  const lo = range && which === 'b' ? a : s.min
  const hi = range && which === 'a' ? b : s.max
  const big = s.step * 10
  const delta: Record<string, number> = {
    ArrowRight: s.step, ArrowUp: s.step, ArrowLeft: -s.step, ArrowDown: -s.step,
    PageUp: big, PageDown: -big,
  }
  let next: number | undefined
  if (key in delta) next = s.snap(cur + (delta[key] ?? 0) * (shiftKey ? 10 : 1))
  else if (key === 'Home') next = lo
  else if (key === 'End') next = hi
  if (next === undefined) return undefined
  return clamp(next, lo, hi)
}

/** A double click goes back to the initial value; in a range a locked end stays and the other cannot cross it. */
export function resetPoints(initial: number | Points, locks: Locks, a: number, b: number): [number, number] {
  if (!Array.isArray(initial)) return [initial, b]
  const na = locks[0] ? a : Math.min(initial[0], locks[1] ? b : initial[1])
  const nb = locks[1] ? b : Math.max(initial[1], locks[0] ? a : initial[0])
  return [na, nb]
}
