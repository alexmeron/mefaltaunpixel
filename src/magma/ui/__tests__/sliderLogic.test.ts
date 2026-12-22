import { describe, expect, it } from 'vitest'
import { MAX_STRETCH } from '../components/Slider/liquid'
import type { Gesture } from '../components/Slider/sliderGeometry'
import { isValueKey, makeScale, nextByKey, pickTarget, resetPoints, resolveClick, resolveDrag, rubberStretch, tickPositions, valueAt } from '../components/Slider/sliderLogic'

const gesture = (over: Partial<Gesture>): Gesture => ({
  pointerId: 1, startX: 0, startY: 0, left: 0, width: 100, isDrag: true, target: 'a', startA: 0, startB: 0,
  anchorX: 0, anchorRaw: 0, factor: 1, raw: 0, raw0: 0, ...over,
})

describe('scale', () => {
  it('maps values to percentages and snaps to the step', () => {
    const s = makeScale(0, 100, 1)
    expect([s.percentOf(25), s.percentOf(-5), s.percentOf(130)]).toEqual([25, 0, 100])
    expect([s.snap(12.4), s.snap(12.6), s.snap(-5), s.snap(130)]).toEqual([12, 13, 0, 100])
  })
  it('keeps the decimals of a fractional step', () => {
    const s = makeScale(0, 1, 0.25)
    expect(s.decimals).toBe(2)
    expect(s.snap(0.3)).toBe(0.25)
  })
  it('starts a bipolar slider at zero, in the middle of a symmetric range', () => {
    const s = makeScale(-50, 50, 1)
    expect([s.origin, s.originPct]).toEqual([0, 50])
  })
  it('keeps the origin inside a range that does not contain zero', () => {
    expect(makeScale(10, 20, 1).origin).toBe(10)
  })
  it('never divides by zero when min equals max', () => {
    const s = makeScale(10, 10, 1)
    expect(s.span).toBe(1)
    expect(Number.isFinite(s.percentOf(10))).toBe(true)
  })
})

describe('ticks', () => {
  it('draws one per step when there are few', () => {
    expect(tickPositions({ min: 0, max: 4, step: 1 })).toEqual([25, 50, 75])
  })
  it('draws every 10 % when there are many steps', () => {
    expect(tickPositions({ min: 0, max: 100, step: 1 })).toEqual([10, 20, 30, 40, 50, 60, 70, 80, 90])
  })
})

describe('pointer value', () => {
  it('reads the raw value under the pointer', () => {
    expect(valueAt(200, { left: 100, width: 200 }, { min: 0, span: 100 })).toBe(50)
  })
  it('resists past an end, and not at all when off or inside', () => {
    const g = { width: 200 }
    expect(rubberStretch(10, g, { span: 100 }, false)).toBe(0)
    expect(rubberStretch(0, g, { span: 100 }, true)).toBe(0)
    expect(rubberStretch(10, g, { span: 100 }, true)).toBeCloseTo(MAX_STRETCH * Math.tanh(20 / 90))
    expect(rubberStretch(-10, g, { span: 100 }, true)).toBeCloseTo(-MAX_STRETCH * Math.tanh(20 / 90))
  })
})

describe('which edge a press grabs', () => {
  const s = makeScale(0, 100, 1)
  const g = { left: 0, width: 1000 }
  const r = { range: true, a: 20, b: 80 }
  it('a single handle always moves', () => {
    expect(pickTarget(50, 500, g, { range: false, a: 50, b: 50 }, s)).toBe('a')
  })
  it('outside the interval it is the edge on that side', () => {
    expect(pickTarget(10, 100, g, r, s)).toBe('a')
    expect(pickTarget(90, 900, g, r, s)).toBe('b')
  })
  it('inside, near an edge it grabs that edge', () => {
    expect(pickTarget(21, 210, g, r, s)).toBe('a')
    expect(pickTarget(79, 790, g, r, s)).toBe('b')
  })
  it('inside and far from both it grabs the whole interval', () => {
    expect(pickTarget(50, 500, g, r, s)).toBe('both')
  })
})

describe('dragging', () => {
  const s = makeScale(0, 100, 1)
  it('moves a single handle to the stepped pointer value', () => {
    const d = resolveDrag(gesture({ target: 'a', raw: 42.4, startA: 10, startB: 10 }), false, s)
    expect([d.nextA, d.over, d.fillTo]).toEqual([42, 0, [42.4, 10]])
  })
  it('reports how far it is past the end and stops at the end', () => {
    const d = resolveDrag(gesture({ target: 'a', raw: 120, startA: 10, startB: 10 }), false, s)
    expect([d.nextA, d.over]).toEqual([100, 20])
  })
  it('a range edge cannot cross the other one', () => {
    const d = resolveDrag(gesture({ target: 'a', raw: 70, startA: 20, startB: 60 }), true, s)
    expect([d.nextA, d.nextB, d.fillTo]).toEqual([60, 60, [60, 60]])
  })
  it('the whole interval keeps its width', () => {
    const d = resolveDrag(gesture({ target: 'both', raw0: 30, raw: 45, startA: 20, startB: 60 }), true, s)
    expect([d.nextA, d.nextB, d.fillTo]).toEqual([35, 75, [35, 75]])
  })
  it('the whole interval stops at the end and reports the excess', () => {
    const d = resolveDrag(gesture({ target: 'both', raw0: 30, raw: 90, startA: 20, startB: 60 }), true, s)
    expect([d.nextA, d.nextB, d.over]).toEqual([60, 100, 20])
  })
})

describe('click', () => {
  const s = makeScale(0, 100, 1)
  it('sends the grabbed edge to the pointer', () => {
    expect(resolveClick(gesture({ target: 'a', startA: 10, startB: 60 }), 30, true, s)).toEqual({ edge: 'a', bounded: 30, to: 30 })
  })
  it('does not let a range edge pass the other', () => {
    expect(resolveClick(gesture({ target: 'a', startA: 10, startB: 60 }), 90, true, s)?.bounded).toBe(60)
    expect(resolveClick(gesture({ target: 'b', startA: 40, startB: 60 }), 10, true, s)?.bounded).toBe(40)
  })
  it('does nothing on the whole interval', () => {
    expect(resolveClick(gesture({ target: 'both' }), 50, true, s)).toBeNull()
  })
})

describe('keyboard', () => {
  const s = makeScale(0, 100, 1)
  const single = { range: false, a: 10, b: 10 }
  it('arrows move one step, with Shift ten, Page keys ten', () => {
    expect(nextByKey('ArrowRight', false, 'a', single, s)).toBe(11)
    expect(nextByKey('ArrowLeft', false, 'a', single, s)).toBe(9)
    expect(nextByKey('ArrowUp', true, 'a', single, s)).toBe(20)
    expect(nextByKey('PageUp', false, 'a', single, s)).toBe(20)
    expect(nextByKey('PageDown', false, 'a', single, s)).toBe(0)
  })
  it('Home and End go to the limits', () => {
    expect(nextByKey('Home', false, 'a', single, s)).toBe(0)
    expect(nextByKey('End', false, 'a', single, s)).toBe(100)
  })
  it('stays inside the range and inside the other edge', () => {
    expect(nextByKey('ArrowRight', false, 'a', { range: false, a: 100, b: 100 }, s)).toBe(100)
    expect(nextByKey('ArrowRight', false, 'a', { range: true, a: 60, b: 60 }, s)).toBe(60)
    expect(nextByKey('ArrowLeft', false, 'b', { range: true, a: 50, b: 50 }, s)).toBe(50)
    expect(nextByKey('End', false, 'a', { range: true, a: 20, b: 70 }, s)).toBe(70)
  })
  it('ignores other keys', () => {
    expect(nextByKey('Tab', false, 'a', single, s)).toBeUndefined()
    expect(isValueKey('ArrowLeft') && isValueKey('PageDown') && isValueKey('Home') && isValueKey('End')).toBe(true)
    expect(isValueKey('Tab') || isValueKey('Enter')).toBe(false)
  })
})

describe('double click reset', () => {
  it('sends a single value back to its initial value', () => {
    expect(resetPoints(30, [false, false], 80, 80)).toEqual([30, 80])
  })
  it('sends a range back to its initial interval', () => {
    expect(resetPoints([10, 90], [false, false], 30, 40)).toEqual([10, 90])
  })
  it('a locked end stays and the other does not cross it', () => {
    expect(resetPoints([10, 90], [true, false], 30, 40)).toEqual([30, 90])
    expect(resetPoints([10, 90], [false, true], 30, 40)).toEqual([10, 40])
    expect(resetPoints([10, 90], [true, true], 30, 40)).toEqual([30, 40])
  })
})
