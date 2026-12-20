/**
 * Pagination motion, ported from magma-pagination-final.html. Framework-free: the liquid selection draws into an
 * SVG path, and the Compact digits roll one by one with the Web Animations API.
 */
export interface SelectionParams { duration: number; stretch: number; viscosity: number; elasticity: number }

const clamp = (x: number) => Math.max(0, Math.min(1, x))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The shared selection: one rounded shape behind the numbers. Its two edges travel at different speeds (the head
 * ahead, the tail lagging), so it stretches between pages and gathers itself at the destination. The parameters are
 * scaled so that the defaults (stretch 18, viscosity 25, elasticity 12) are exactly the reference's constants.
 */
export function createSelection(path: SVGPathElement, read: () => SelectionParams) {
  let raf = 0
  let pos: [number, number, number] | null = null

  function draw(x: number, w: number, p = 0) {
    pos = [x, w, p]
    const y = 1, h = 34, r = 10, R = x + w, B = y + h, d = p * 3.2, m = x + w * 0.5
    path.setAttribute('d', d && w > 2 * r + 4
      ? `M${x + r} ${y} Q${m} ${y + d} ${R - r} ${y} Q${R} ${y} ${R} ${y + r} V${B - r} Q${R} ${B} ${R - r} ${B} Q${m} ${B - d} ${x + r} ${B} Q${x} ${B} ${x} ${B - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`
      : `M${x + r} ${y} H${R - r} Q${R} ${y} ${R} ${y + r} V${B - r} Q${R} ${B} ${R - r} ${B} H${x + r} Q${x} ${B} ${x} ${B - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`)
  }

  function move(target: number, w: number, instant = false) {
    cancelAnimationFrame(raf)
    if (!pos || instant || reduced()) { draw(target, w); return }
    const [x, oldW, p] = pos
    const begin = performance.now()
    const dir = target >= x ? 1 : -1
    const c = read()
    const k = c.stretch / 18
    function frame(now: number) {
      const t = clamp((now - begin) / c.duration)
      const head = 1 - (1 - t) ** (4.2 - c.viscosity * 0.024)
      const tail = 1 - (1 - clamp((t - 0.085 * k) / (1 - 0.085 * k))) ** (3.1 - c.viscosity * 0.024)
      const l = mix(x, target, dir > 0 ? tail : head)
      const r = mix(x + oldW, target + w, dir > 0 ? head : tail)
      const width = Math.max(w, Math.min(w + 20 * k, r - l))
      draw(dir > 0 ? r - width : l, width, Math.min(1, (width - w) / Math.max(1, 14 * k)) + p * (c.elasticity / 12) * (1 - t) ** 5)
      if (t < 1) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
  }

  return { move, cancel: () => cancelAnimationFrame(raf) }
}

/**
 * Compact: every digit is its own slot. Only the digits that change roll (the old one leaves, the new one enters
 * from the direction of travel, with a hint of blur); the rest stay perfectly still. `k` scales the timings.
 */
export function rollDigits(number: HTMLElement, value: string, dir: 1 | -1, digitClass: string, k = 1) {
  number.setAttribute('aria-label', value)
  while (number.children.length > value.length) number.lastElementChild!.remove()
  const still = reduced()
  for (let i = 0; i < value.length; i++) {
    let slot = number.children[i] as HTMLElement | undefined
    if (!slot) {
      slot = document.createElement('div')
      slot.className = digitClass
      slot.setAttribute('aria-hidden', 'true')
      number.appendChild(slot)
    }
    if (slot.dataset.digit === value[i]) continue
    const prior = slot.lastElementChild
    for (const e of [...slot.children]) { e.getAnimations().forEach((a) => a.cancel()); if (e !== prior) e.remove() }
    slot.dataset.digit = value[i]
    const s = document.createElement('span')
    s.textContent = value[i]!
    slot.appendChild(s)
    if (prior && !still) {
      prior.animate([{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: `translateY(${-dir * 18}px)`, filter: 'blur(1px)' }], { duration: 110 * k, fill: 'forwards' }).onfinish = () => prior.remove()
      s.animate([{ opacity: 0, transform: `translateY(${dir * 18}px)`, filter: 'blur(1px)' }, { opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' }], { delay: 65 * k, duration: 190 * k, fill: 'backwards', easing: 'cubic-bezier(.2,.75,.22,1)' })
    } else prior?.remove()
  }
}
