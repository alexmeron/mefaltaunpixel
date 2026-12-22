import { useEffect, useRef } from 'react'
import { useAnimationFrame, useInView, useReducedMotion } from 'motion/react'
import { ICONS, activate, clamp, defaults, draw, ease, f, lerp, makeState, settle, standardPhysics, update, type IconId, type IconState, type Physics } from './engine'
import { useMotionMode } from '../../foundations/motionMode'
import styles from './AnimatedIcons.module.css'

const svgProps = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const

/** The 18 interactive icons. Physics are read live; change `resetKey` to send every icon back to its initial state. */
export function AnimatedIconGrid({ physics: physicsProp = defaults, labels, resetKey = 0 }: { physics?: Physics; labels: Record<IconId, string>; resetKey?: number }) {
  const physics = useMotionMode() === 'standard' ? standardPhysics : physicsProp
  const root = useRef<HTMLDivElement>(null)
  const states = useRef<IconState[]>([])
  const params = useRef<Physics>({ ...physics })
  const reduced = useReducedMotion() ?? false

  useEffect(() => { Object.assign(params.current, physics) }, [physics])
  useEffect(() => {
    const svgs = root.current!.querySelectorAll<SVGSVGElement>('button > svg')
    states.current = ICONS.map((config, i) => {
      const s = makeState(config, svgs[i]!, params.current)
      if (s.toggle) svgs[i]!.parentElement!.setAttribute('aria-pressed', String(!!s.target))
      draw(s)
      return s
    })
  }, [resetKey])
  useEffect(() => {
    if (reduced) states.current.forEach((s) => { settle(s); draw(s) })
  }, [reduced])
  useAnimationFrame((_, delta) => {
    const dt = Math.min(0.032, delta / 1000 || 0.016)
    states.current.forEach((s) => { update(s, dt) })
  })

  return (
    <div className={styles.wrap}>
      <div ref={root} className={styles.grid}>
        {ICONS.map(([id], i) => (
          <button
            key={id} type="button" className={styles.tile} data-icon={id} aria-label={labels[id]}
            onClick={(e) => {
              const s = states.current[i]
              if (!s) return
              activate(s, reduced)
              if (s.toggle) e.currentTarget.setAttribute('aria-pressed', String(!!s.target))
            }}
          >
            <svg {...svgProps} />
            <span className={styles.label}>{labels[id]}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

const ORDER: IconId[] = ['heart', 'calendar', 'star', 'theme', 'send', 'bookmark', 'bell', 'download', 'trash', 'lock', 'eye', 'copy', 'refresh', 'search', 'sound', 'wifi', 'menu', 'link']
const TIMING = { interval: 2.2, entry: 0.52, trigger: 0.56, exit: 0.52, overlap: 0.22 }
interface Slide { el: HTMLSpanElement; s: IconState; start: number; triggered: boolean }

function mountSlide(host: HTMLElement, index: number, start: number): Slide {
  const id = ORDER[index % ORDER.length]
  const el = document.createElement('span')
  el.className = styles.slide!
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const attrs = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.65', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }
  for (const [k, v] of Object.entries(attrs)) svg.setAttribute(k, v)
  el.appendChild(svg)
  host.appendChild(el)
  const s = makeState(ICONS.find((c) => c[0] === id)!, svg, defaults)
  draw(s)
  return { el, s, start, triggered: false }
}

/** The autonomous sequence for the gallery card. Click to pause; with reduced motion, click for the next icon. */
export function AnimatedIconShowcase({ labels }: { labels: { pause: string; resume: string; next: string } }) {
  const host = useRef<HTMLButtonElement>(null)
  const slides = useRef<Slide[]>([])
  const clock = useRef(0)
  const next = useRef(1)
  const paused = useRef(false)
  const inView = useInView(host, { amount: 0.2 })
  const reduced = useReducedMotion() ?? false

  useEffect(() => {
    const el = host.current!
    clock.current = 0
    next.current = 1
    paused.current = false
    const first = mountSlide(el, 0, 0)
    first.el.style.transform = reduced ? 'scale(1)' : 'translateX(38px) scale(.42)'
    first.el.style.opacity = reduced ? '1' : '0'
    slides.current = [first]
    el.setAttribute('aria-label', reduced ? labels.next : labels.pause)
    return () => { slides.current.forEach((x) => x.el.remove()); slides.current = [] }
  }, [reduced, labels])

  useAnimationFrame((_, delta) => {
    const el = host.current
    if (!el || reduced || paused.current || !inView || document.hidden) return
    const dt = Math.min(0.032, delta / 1000 || 0.016)
    clock.current += dt
    while (clock.current >= next.current * TIMING.interval - TIMING.overlap) {
      slides.current.push(mountSlide(el, next.current, next.current * TIMING.interval - TIMING.overlap))
      next.current++
    }
    slides.current = slides.current.filter((slide) => {
      const age = clock.current - slide.start
      const end = TIMING.interval + TIMING.overlap
      if (age >= end) { slide.el.remove(); return false }
      if (age >= TIMING.trigger && !slide.triggered) { slide.triggered = true; activate(slide.s, false) }
      update(slide.s, dt)
      const entering = clamp(age / TIMING.entry), leaving = clamp((age - (end - TIMING.exit)) / TIMING.exit)
      const springEase = entering === 1 ? 1 : 1 - Math.exp(-7 * entering) * Math.cos(10 * entering)
      const scale = lerp(0.42, 1, springEase) * lerp(1, 0.42, ease(leaving))
      const x = lerp(38, 0, ease(entering)) - 38 * ease(leaving)
      slide.el.style.transform = `translateX(${f(x)}px) scale(${f(scale)})`
      slide.el.style.opacity = String(f(ease(entering * 2.1) * (1 - ease(leaving))))
      return true
    })
  })

  return (
    <button
      ref={host} type="button" className={styles.showcase}
      onClick={() => {
        const el = host.current!
        if (reduced) {
          slides.current.forEach((x) => x.el.remove())
          const slide = mountSlide(el, next.current++, 0)
          slide.el.style.transform = 'scale(1)'
          slide.el.style.opacity = '1'
          activate(slide.s, true)
          slides.current = [slide]
          return
        }
        paused.current = !paused.current
        el.setAttribute('aria-label', paused.current ? labels.resume : labels.pause)
      }}
    />
  )
}
