import { AVATAR_MOTION } from './Avatar.defaults'

interface Wave { weight: number; velocity: number; target: number }

/**
 * The motion of the group. Each avatar has a critically damped weight (0 at rest, 1 under the pointer) that keeps its
 * velocity when the pointer changes direction. The weights drive three custom properties per avatar: the lift, the
 * zoom and the push each neighbour gets away from the avatar that rises.
 */
export class AvatarFlow {
  private waves: Wave[] = []
  private hot = -1
  private raf = 0
  private last = 0

  private items: () => (HTMLElement | null)[]
  private enabled: (index: number) => boolean

  constructor(items: () => (HTMLElement | null)[], enabled: (index: number) => boolean) {
    this.items = items
    this.enabled = enabled
  }

  setHot(index: number) {
    if (this.hot === index) return
    this.hot = index
    this.wake()
  }

  /** Runs the loop until every weight has settled. */
  wake() {
    const n = this.items().length
    while (this.waves.length < n) this.waves.push({ weight: 0, velocity: 0, target: 0 })
    this.waves.forEach((w, i) => { w.target = Number(i === this.hot) })
    if (this.raf) return
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.frame)
  }

  destroy() { cancelAnimationFrame(this.raf); this.raf = 0 }

  private frame = (now: number) => {
    const dt = Math.max(0, Math.min(0.064, (now - this.last) / 1000))
    this.last = now
    const snap = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let moving = false
    for (const w of this.waves) {
      const k = w.target ? AVATAR_MOTION.enter : AVATAR_MOTION.leave
      const delta = w.weight - w.target
      const impulse = w.velocity + k * delta
      const decay = Math.exp(-k * dt)
      w.weight = w.target + (delta + impulse * dt) * decay
      w.velocity = (w.velocity - k * impulse * dt) * decay
      if (snap || Math.abs(w.weight - w.target) + Math.abs(w.velocity) / k < 0.001) { w.weight = w.target; w.velocity = 0 } else moving = true
    }
    const els = this.items()
    const order = this.waves.map((_, i) => i).filter((i) => this.enabled(i))
    order.forEach((i, j) => {
      let push = 0
      order.forEach((index, n) => { push += Math.sign(j - n) * this.waves[index].weight })
      const el = els[i]
      if (!el) return
      el.style.setProperty('--push', `${AVATAR_MOTION.push * push}px`)
      el.style.setProperty('--lift', `${-AVATAR_MOTION.lift * this.waves[i].weight}px`)
      el.style.setProperty('--zoom', String(1 + AVATAR_MOTION.zoom * this.waves[i].weight))
      el.style.zIndex = this.waves[i].weight > 0.26 ? '3' : 'auto'
    })
    this.raf = moving ? requestAnimationFrame(this.frame) : 0
  }
}
