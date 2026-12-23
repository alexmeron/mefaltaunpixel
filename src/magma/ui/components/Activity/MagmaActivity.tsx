import { useId, useLayoutEffect, useRef, useState } from 'react'
import { ACTIVITY_COPY, ACTIVITY_DEFAULTS, type MagmaActivityAppearance, type MagmaActivityVariant } from './Activity.defaults'
import { clamp, drawSwarm, mix, smooth } from './particles'
import styles from './MagmaActivity.module.css'
import { mergeRefs, nativeProps, type WithNative } from '../_internal/props'

/** The props of the control itself. `MagmaActivityProps` adds every attribute of the root `<div>`. */
export interface MagmaActivityOwnProps {
  /** Formation of the particles: Swarm, Hollow or Core. Changing it keeps the motion going. */
  variant?: MagmaActivityVariant
  appearance?: MagmaActivityAppearance
  /** Controlled state. Leave it out and the component keeps its own. */
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  /** Speed of the particles' own motion (0.25 – 2). */
  speed?: number
  /** Speed of the expand / collapse and of the change between formations (0.5 – 2). */
  transition?: number
  /** Defaults to the formation's own label. */
  label?: string
  /** Defaults to the formation's own description. */
  description?: string
  disabled?: boolean
  /** Click outside collapses it. On by default. */
  outsideClose?: boolean
  className?: string
}

export type MagmaActivityProps = WithNative<MagmaActivityOwnProps, 'div'>

interface Geometry {
  width: number; cloud: number; left: number; textLeft: number; titleSize: number
  compactW: number; block: number; height: number
}

const px = (v: number) => `${v}px`
const move = (el: HTMLElement, x: number, y: number) => { el.style.transform = `translate3d(${px(x)},${px(y)},0)` }

/**
 * An organic activity indicator that becomes a contextual surface. The presentation lives here (geometry, spring,
 * layout); the particles are drawn by `particles.ts`. Each instance owns its refs, loop and listeners.
 */
export function MagmaActivity({
  variant = ACTIVITY_DEFAULTS.variant, appearance = ACTIVITY_DEFAULTS.appearance, expanded, defaultExpanded = ACTIVITY_DEFAULTS.expanded,
  onExpandedChange, speed = ACTIVITY_DEFAULTS.speed, transition = ACTIVITY_DEFAULTS.transition, label, description,
  disabled = ACTIVITY_DEFAULTS.disabled, outsideClose = true, className, ref: forwardedRef, ...native
}: MagmaActivityProps) {
  const text = { label: label ?? ACTIVITY_COPY[variant].label, description: description ?? ACTIVITY_COPY[variant].description }
  const [open, setOpen] = useState(expanded ?? defaultExpanded)
  const [seen, setSeen] = useState(expanded)
  if (expanded !== seen) { setSeen(expanded); if (expanded !== undefined) setOpen(expanded) }

  const id = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const titleRef = useRef<HTMLSpanElement>(null)
  const descRef = useRef<HTMLSpanElement>(null)
  const arrowRef = useRef<HTMLSpanElement>(null)

  // What the loop reads each frame, so a prop change never restarts it.
  const live = useRef({ variant, appearance, speed, transition, open, outsideClose, onChange: onExpandedChange })
  useLayoutEffect(() => { Object.assign(live.current, { variant, appearance, speed, transition, outsideClose, onChange: onExpandedChange }) })
  const engine = useRef<{ measure: () => void; wake: () => void; setOpen: (v: boolean) => void } | null>(null)

  useLayoutEffect(() => {
    const root = rootRef.current, button = buttonRef.current, canvas = canvasRef.current
    const title = titleRef.current, desc = descRef.current, arrow = arrowRef.current
    const ctx = canvas?.getContext('2d')
    if (!root || !button || !canvas || !title || !desc || !arrow || !ctx) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')

    let phase = Number(live.current.open), velocity = 0, time = 0.3, last = 0, raf = 0, dark = false, visible = true
    let hollow = Number(live.current.variant !== 'swarm'), nucleus = Number(live.current.variant === 'core')
    let geometry: Geometry | undefined
    let drawnScale = 1
    const readTheme = () => { dark = getComputedStyle(root).colorScheme.includes('dark') }

    function render(f: number, size: number) {
      drawSwarm(canvas!, ctx!, { t: time, f, size, hollow, nucleus, appearance: live.current.appearance, dark })
    }

    function measure() {
      const width = root!.clientWidth
      const tight = width <= 350
      const cloud = Math.min(136, Math.max(76, width - 294), width * 0.33)
      const left = tight ? 10 : 14, gap = tight ? 8 : 12, right = tight ? 16 : 24
      const textLeft = left + cloud + gap
      const titleSize = tight ? 16 : 18
      // Keep the text column at its final measure even during collapse.
      desc!.style.width = px(width - textLeft - right)
      title!.style.fontSize = '14px'
      title!.style.maxWidth = 'none'
      const compactW = Math.min(width, Math.ceil(title!.getBoundingClientRect().width + 44 + 13 + 16 + 14))
      // The caption is drawn scaled while collapsed: measure its own, unscaled height.
      const block = titleSize * 1.3 + 6 + desc!.getBoundingClientRect().height / drawnScale
      const height = Math.ceil(Math.max(cloud + 28, block + 44))
      geometry = { width, cloud, left, textLeft, titleSize, compactW, block, height }
      root!.style.height = px(height)
      draw()
    }

    function draw() {
      if (!geometry) return
      const { width, cloud, left, textLeft, titleSize, compactW, block, height } = geometry
      const f = clamp(phase), size = mix(24, cloud, f)
      const w = mix(compactW, width, f), h = mix(44, height, f)
      button!.style.width = px(w)
      button!.style.height = px(h)
      button!.style.borderRadius = px(mix(22, 26, f))
      canvas!.style.width = canvas!.style.height = px(size)
      move(canvas!, mix(10, left, f), (h - size) * 0.5)
      const font = mix(14, titleSize, f)
      title!.style.fontSize = px(font)
      const x = mix(44, textLeft, f)
      title!.style.maxWidth = px(Math.max(0, w - x - mix(38, 16, f)))
      const lift = smooth((f - 0.1) / 0.9)
      const y = (h - 1.3 * font) / 2 - (block - titleSize * 1.3) * 0.5 * lift
      move(title!, x, y)
      // The caption leaves before the column narrows. The title never fades out.
      const reveal = smooth((f - 0.67) / 0.33)
      desc!.style.opacity = String(reveal)
      move(desc!, x, y + 1.3 * font + 6 + 3 * (1 - reveal))
      drawnScale = mix(0.68, 1, f)
      desc!.style.transform += ` scale(${drawnScale})`
      arrow!.style.opacity = String(1 - smooth(f / 0.32))
      move(arrow!, w - 30, (h - 16) / 2)
      render(f, size)
    }

    function tick(now: number) {
      raf = 0
      // A bad number must never leave the canvas blank for good.
      if (!Number.isFinite(phase) || !Number.isFinite(velocity)) { phase = Number(live.current.open); velocity = 0 }
      if (!Number.isFinite(time)) time = 0.3
      const dt = last ? Math.min(0.062, Math.max(0, (now - last) / 1000)) : 0
      last = now
      const { variant: v, speed: s, transition: tr, open: isOpen } = live.current
      const target = Number(isOpen)
      if (reduced.matches) {
        phase = target; velocity = 0; hollow = Number(v !== 'swarm'); nucleus = Number(v === 'core'); draw(); return
      }
      const moving = phase !== target || velocity !== 0
      if (moving) {
        // Analytic critically damped spring. Direction changes retain the current velocity.
        // Give the description time to fade, then draw the two remaining elements together.
        const rate = (isOpen ? 18 : 8 + 14 * smooth((1 - phase) / 0.35)) * tr
        const delta = phase - target, k = velocity + rate * delta, decay = Math.exp(-rate * dt)
        phase = target + (delta + k * dt) * decay
        velocity = (velocity - rate * k * dt) * decay
        if (Math.abs(phase - target) < 0.00075 && Math.abs(velocity) < 0.02) { phase = target; velocity = 0 }
      }
      hollow = mix(hollow, Number(v !== 'swarm'), 1 - Math.exp(-dt * 3 * tr))
      nucleus = mix(nucleus, Number(v === 'core'), 1 - Math.exp(-dt * 3 * tr))
      time += dt * s * mix(1.37, 0.72, clamp(phase))
      if (moving) draw(); else if (geometry) render(phase, isOpen ? geometry.cloud : 24)
      if (!document.hidden && visible) raf = requestAnimationFrame(tick)
    }
    const wake = () => { if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(tick) } }

    engine.current = {
      measure, wake,
      setOpen(v) {
        live.current.open = v
        if (reduced.matches) { phase = Number(v); velocity = 0; draw() } else wake()
      },
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && live.current.open) { request(false); button.focus({ preventScroll: true }) }
    }
    const onDocClick = (e: MouseEvent) => {
      // Only a person's click counts: the gallery's own loops click other cards.
      if (e.isTrusted && live.current.open && live.current.outsideClose && !button.contains(e.target as Node)) request(false)
    }
    function request(v: boolean) { live.current.onChange?.(v); setOpen(v) }
    const onVisibility = () => { last = 0; if (!document.hidden) wake() }
    const onTheme = () => { readTheme(); wake() }

    const ro = new ResizeObserver(measure)
    ro.observe(root)
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake() })
    io.observe(root)
    const mo = new MutationObserver(onTheme)
    mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['data-theme', 'data-mg-theme'] })
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onDocClick)
    document.addEventListener('visibilitychange', onVisibility)
    reduced.addEventListener('change', wake)
    button.addEventListener('click', onButton)
    function onButton() { if (!button!.disabled) request(!live.current.open) }

    readTheme()
    measure()
    // Hidden until the font is in: measuring with the fallback and then again with Inter made the pill jump.
    let revealed = false
    const reveal = () => { if (revealed) return; revealed = true; measure(); root.dataset.ready = 'true' }
    Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 500))]).then(reveal)
    wake()

    return () => {
      cancelAnimationFrame(raf); raf = 0
      ro.disconnect(); io.disconnect(); mo.disconnect()
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onDocClick)
      document.removeEventListener('visibilitychange', onVisibility)
      reduced.removeEventListener('change', wake)
      button.removeEventListener('click', onButton)
      engine.current = null
    }
  }, [])

  // The state follows the React state; the formation, speed and appearance are read live by the loop.
  useLayoutEffect(() => { engine.current?.setOpen(open) }, [open])
  useLayoutEffect(() => { engine.current?.wake() }, [variant, appearance, speed, transition])
  useLayoutEffect(() => { engine.current?.measure() }, [text.label, text.description])


  // When the formation changes, the old words fade out in place while the new ones rise in from below, fully opaque (the surface clips them).
  const shown = useRef({ label: text.label, description: text.description, variant })
  useLayoutEffect(() => {
    const prev = shown.current
    shown.current = { label: text.label, description: text.description, variant }
    // Typing a label is not a change of formation: only the formation's own words animate.
    if (prev.variant === variant || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const opts = { duration: 420 / live.current.transition, easing: 'cubic-bezier(.22,.72,.24,1)', fill: 'both' as const }
    const swap = (host: HTMLElement | null, before: string, after: string) => {
      const next = host?.firstElementChild as HTMLElement | null
      if (!host || !next || before === after) return
      const old = next.cloneNode(true) as HTMLElement
      old.textContent = before
      Object.assign(old.style, { position: 'absolute', top: '0', left: '0', width: '100%', pointerEvents: 'none' })
      host.appendChild(old)
      const gone = old.animate([{ opacity: 1 }, { opacity: 0 }], opts)
      gone.onfinish = gone.oncancel = () => old.remove()
      window.setTimeout(() => old.remove(), opts.duration + 200)
      next.animate([{ transform: 'translateY(28px)' }, { transform: 'translateY(0)' }], opts)
    }
    swap(titleRef.current, prev.label, text.label)
    swap(descRef.current, prev.description, text.description)
  }, [text.label, text.description, variant])

  return (
    <div {...nativeProps(native)} ref={mergeRefs(rootRef, forwardedRef)} data-ready="false" className={[styles.root, className].filter(Boolean).join(' ')}>
      <button
        ref={buttonRef} type="button" className={styles.toggle} disabled={disabled}
        aria-expanded={open} aria-labelledby={`${id}-label`} aria-controls={`${id}-desc`} aria-describedby={open ? `${id}-desc` : undefined}
      >
        <canvas ref={canvasRef} className={styles.swarm} aria-hidden />
        <span ref={titleRef} id={`${id}-label`} className={styles.label}><span>{text.label}</span></span>
        <span ref={descRef} id={`${id}-desc`} className={styles.description} aria-hidden={!open}><span style={{ display: 'block' }}>{text.description}</span></span>
        <span ref={arrowRef} className={styles.arrow} aria-hidden>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m4 6 4 4 4-4" /></svg>
        </span>
      </button>
    </div>
  )
}
