// jsdom has no layout, media queries or observers. These stubs are enough for the components to mount.
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

if (typeof window !== 'undefined') {
afterEach(() => cleanup())

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false, media: query, onchange: null,
    addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {}, dispatchEvent: () => false,
  }),
})

class Stub { observe() {} unobserve() {} disconnect() {} takeRecords() { return [] } }
for (const name of ['ResizeObserver', 'IntersectionObserver', 'MutationObserver'] as const) {
  if (!(name in window)) Object.defineProperty(window, name, { writable: true, value: Stub })
}
Object.defineProperty(window, 'ResizeObserver', { writable: true, value: Stub })
Object.defineProperty(window, 'IntersectionObserver', { writable: true, value: Stub })

window.requestAnimationFrame = (cb) => window.setTimeout(() => cb(performance.now()), 16) as unknown as number
window.cancelAnimationFrame = (id) => window.clearTimeout(id)
Element.prototype.animate = vi.fn(() => ({ cancel() {}, finish() {}, onfinish: null, finished: Promise.resolve() })) as never
Element.prototype.getAnimations = () => []
// jsdom has no pointer capture; the Stepper and the sliders call it on pointerdown.
Element.prototype.setPointerCapture = () => {}
Element.prototype.releasePointerCapture = () => {}
Element.prototype.hasPointerCapture = () => false
// motion builds `new Animation(new KeyframeEffect(...))` for some transforms, and jsdom has neither class.
class KeyframeEffectStub { target: unknown; keyframes: unknown; options: unknown; constructor(target: unknown, keyframes: unknown, options: unknown) { this.target = target; this.keyframes = keyframes; this.options = options } }
class AnimationStub {
  effect: unknown; startTime: number | null = null; currentTime: number | null = 0; playbackRate = 1; playState = 'idle'; onfinish: null | (() => void) = null
  finished = Promise.resolve(this); ready = Promise.resolve(this)
  constructor(effect?: unknown) { this.effect = effect }
  play() {} pause() {} cancel() {} finish() {} commitStyles() {} updatePlaybackRate() {}
  addEventListener() {} removeEventListener() {}
}
Object.assign(window, { KeyframeEffect: KeyframeEffectStub, Animation: AnimationStub })
;(SVGElement.prototype as unknown as { getTotalLength: () => number }).getTotalLength = () => 100
;(SVGElement.prototype as unknown as { getBBox: () => DOMRect }).getBBox = () => ({ x: 0, y: 0, width: 0, height: 0 }) as DOMRect

class Path2DStub { addPath() {} closePath() {} moveTo() {} lineTo() {} bezierCurveTo() {} quadraticCurveTo() {} arc() {} rect() {} }
;(window as unknown as { Path2D: unknown }).Path2D = Path2DStub
const ctx = new Proxy({}, { get: (_t, k) => (k === 'canvas' ? document.createElement('canvas') : k === 'measureText' ? () => ({ width: 0 }) : () => ctx), set: () => true })
HTMLCanvasElement.prototype.getContext = (() => ctx) as never
}
