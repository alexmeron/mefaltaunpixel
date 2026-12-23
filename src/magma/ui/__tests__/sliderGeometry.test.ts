import { describe, expect, it } from 'vitest'
import { buildPath, clamp, curves, decimalsOf, edgeAnchors } from '../components/Slider/sliderGeometry'

describe('slider geometry', () => {
  it('clamps', () => {
    expect([clamp(5, 0, 3), clamp(-1, 0, 3), clamp(2, 0, 3)]).toEqual([3, 0, 2])
  })
  it('counts the decimals of a step', () => {
    expect([decimalsOf(1), decimalsOf(0.25), decimalsOf(0.001)]).toEqual([0, 2, 3])
  })
  it('a resting edge is a straight line', () => {
    expect(edgeAnchors(40, null)).toEqual([40, 40, 40, 40])
  })
  it('a pushed edge bulges at its inner anchors and keeps both ends', () => {
    const a = edgeAnchors(40, { b: 10, t: 6, s: 0 })
    expect(a[0]).toBe(40)
    expect(a[3]).toBe(40)
    expect(a[1]).toBeGreaterThan(40)
  })
  it('draws three cubic segments per edge', () => {
    expect(curves([0, 0, 0, 0], [0, 1, 2, 3]).match(/C/g)).toHaveLength(3)
  })
  it('builds a closed path with six curves for two edges', () => {
    const d = buildPath([10, null], [90, { b: 4, t: 4, s: 0 }], 36)
    expect(d.startsWith('M10 0H90')).toBe(true)
    expect(d.endsWith('Z')).toBe(true)
    expect(d.match(/C/g)).toHaveLength(6)
  })
})
