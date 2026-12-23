import { animate } from 'motion'
import { useEffect, useLayoutEffect, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { useControllable } from '../_internal/useControllable'
import { STEPPER_DEFAULTS } from './Stepper.defaults'
import type { MagmaStepperProps } from './MagmaStepper.types'
import styles from './MagmaStepper.module.css'
import { useMotionMode } from '../../foundations/motionMode'
import { mergeRefs, nativeProps } from '../_internal/props'

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const nowMs = () => performance.now()
const EASE: [number, number, number, number] = [0.2, 0.8, 0.2, 1]

/** Plays keyframes on an element. Reduced motion collapses every duration to 0. */
const play = (el: Element, frames: Keyframe[], duration: number, easing = 'cubic-bezier(.2,.8,.2,1)') =>
  el.animate(frames, { duration: reduced() ? 0 : duration, easing, fill: 'forwards' })

/**
 * Magma Stepper (Rolling Stepper). Ported from the reference: each digit rolls and blurs on its own and only
 * the digits that change move; the buttons press elastically and repeat when held; the number can be dragged
 * vertically with inertia; reaching a limit gives a quick nudge. The digits are drawn imperatively so a
 * change never re-renders, and the configuration is read live.
 */
export function MagmaStepper(props: MagmaStepperProps) {
  const { ref: forwardedRef, ...native } = props
  const {
    value: valueProp, defaultValue = STEPPER_DEFAULTS.value, onValueChange, size = STEPPER_DEFAULTS.size, disabled = false,
    label, decrementLabel = 'Decrease', incrementLabel = 'Increase', className,
  } = props
  const standard = useMotionMode(props.motion) === 'standard'
  const min = props.min ?? STEPPER_DEFAULTS.min
  const max = props.max ?? STEPPER_DEFAULTS.max
  const [value, setValue] = useControllable<number>(valueProp, defaultValue, onValueChange)
  const cols = Math.max(String(min).length, String(max).length)

  const live = {
    min, max, step: props.step ?? STEPPER_DEFAULTS.step, holdDelay: props.holdDelay ?? STEPPER_DEFAULTS.holdDelay,
    repeatInterval: props.repeatInterval ?? STEPPER_DEFAULTS.repeatInterval, dragToCount: (props.dragToCount ?? STEPPER_DEFAULTS.dragToCount) && !disabled,
    sensitivity: props.sensitivity ?? STEPPER_DEFAULTS.sensitivity, // Standard: dragging stops with the pointer, there is no coasting unless the caller asks for it.
    inertia: props.inertia ?? (standard ? 0 : STEPPER_DEFAULTS.inertia),
    limitFeedback: props.limitFeedback ?? STEPPER_DEFAULTS.limitFeedback, disabled, standard,
  }
  const cfg = useRef(live)
  const current = useRef(value)
  const setRef = useRef(setValue)
  // Effects run in order, so everything below reads the latest values.
  useEffect(() => { cfg.current = live; current.current = value; setRef.current = setValue })

  const root = useRef<HTMLDivElement>(null)
  const valueEl = useRef<HTMLDivElement>(null)
  const columns = useRef<(HTMLDivElement | null)[]>([])
  const shown = useRef<{ value: number; size: string } | null>(null)
  const s = useRef({
    active: null as HTMLButtonElement | null, timeout: 0, interval: 0, raf: 0, carry: 0, velocity: 0,
    drag: null as { id: number; y: number; t: number; v: number } | null,
    anims: new Map<Element, { stop: () => void }>(), limit: null as { stop: () => void } | null,
  })

  // ---- Rolling counter ----
  const sizePx = () => parseFloat(getComputedStyle(root.current!).getPropertyValue('--size')) || 48

  const digit = (column: HTMLElement, char: string, dir: number, instant: boolean, travel: number) => {
    if (instant) column.innerHTML = ''
    const prev = column.querySelector<HTMLElement>('[data-digit]:not([data-leaving])')
    if (prev && prev.textContent === char) return
    if (prev) {
      prev.setAttribute('data-leaving', '')
      const st = getComputedStyle(prev)
      const frames = [{ transform: st.transform, opacity: st.opacity, filter: st.filter }, { transform: `translateY(${-travel * dir}px)`, opacity: 0, filter: 'blur(4px)' }]
      prev.getAnimations().forEach((a) => a.cancel())
      play(prev, frames, 120).finished.then(() => prev.remove()).catch(() => prev.remove())
    }
    if (!char) return
    const next = document.createElement('span')
    next.className = styles.digit
    next.setAttribute('data-digit', '')
    next.textContent = char
    column.appendChild(next)
    if (!instant) play(next, [{ transform: `translateY(${travel * dir}px)`, opacity: 0, filter: 'blur(4px)' }, { transform: 'translateY(0)', opacity: 1, filter: 'blur(0px)' }], 220)
  }

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const px = sizePx()
    const colW = px * 0.375
    const prev = shown.current
    const instant = !prev || prev.size !== String(px)
    const dir = prev ? Math.sign(value - prev.value) || 1 : 1
    const text = String(value)
    const lead = cols - text.length
    columns.current.forEach((col, i) => {
      if (!col) return
      digit(col, i < lead ? '' : text[i - lead], dir, instant, colW)
      const x = i < lead ? i * colW : i * colW - (lead * colW) / 2
      const old = parseFloat(getComputedStyle(col).left) || 0
      col.getAnimations().forEach((a) => a.cancel())
      col.style.left = `${x}px`
      if (!instant && Math.abs(old - x) > 0.1) play(col, [{ left: `${old}px` }, { left: `${x}px` }], 200)
    })
    shown.current = { value, size: String(px) }
  }, [value, cols, size])

  // ---- Stepping ----
  const hitLimit = (dir: number, vertical: boolean) => {
    if (reduced() || !valueEl.current) return
    const st = s.current
    st.limit?.stop()
    const d = vertical ? -dir : dir
    const axis = vertical ? 'y' : 'x'
    // Standard: a plain nudge towards the limit and back, with no rebound past the start.
    st.limit = cfg.current.standard
      ? animate(valueEl.current, { [axis]: [0, 3 * d, 0] }, { duration: cfg.current.limitFeedback / 1000, ease: 'easeOut' })
      : animate(valueEl.current, { [axis]: [0, 4 * d, -1.5 * d, 0] }, { duration: cfg.current.limitFeedback / 1000, times: [0, 0.25, 0.65, 1], ease: 'easeOut' })
  }
  const step = (dir: number, vertical = false) => {
    const c = cfg.current
    const next = clamp(current.current + dir * c.step, c.min, c.max)
    if (next === current.current) { hitLimit(dir, vertical); return false }
    current.current = next
    setRef.current(next)
    return true
  }
  const press = (b: Element, values: number[], duration: number, times?: number[]) => {
    const st = s.current
    st.anims.get(b)?.stop()
    st.anims.set(b, animate(b, { scale: values }, { duration: reduced() ? 0 : duration / 1000, ease: EASE, times }))
  }
  const stop = () => {
    const st = s.current
    clearTimeout(st.timeout); clearInterval(st.interval)
    if (st.active) {
      if (cfg.current.standard) press(st.active, [0.88, 1], 160)
      else press(st.active, [0.88, 1.05, 1], 260, [0, 0.65, 1])
      st.active = null
    }
  }
  const stopInertia = () => { const st = s.current; cancelAnimationFrame(st.raf); st.raf = 0; st.velocity = 0; st.carry = 0 }
  const start = (b: HTMLButtonElement, dir: number) => {
    if (cfg.current.disabled) return
    const st = s.current
    stop(); stopInertia()
    st.active = b
    const valid = step(dir)
    press(b, [1, 0.88], 100)
    if (!valid) return
    st.timeout = window.setTimeout(() => {
      if (st.active !== b || !step(dir)) return
      st.interval = window.setInterval(() => {
        if (!step(dir)) { clearInterval(st.interval); return }
        press(b, [0.82, 0.88], 80)
      }, cfg.current.repeatInterval)
    }, cfg.current.holdDelay)
  }
  const button = (dir: number) => ({
    onPointerDown: (e: PointerEvent<HTMLButtonElement>) => { if (e.button !== 0) return; e.currentTarget.setPointerCapture(e.pointerId); start(e.currentTarget, dir) },
    onPointerUp: stop, onPointerCancel: stop, onLostPointerCapture: stop, onBlur: stop,
    onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) start(e.currentTarget, dir) } },
    onKeyUp: (e: KeyboardEvent<HTMLButtonElement>) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); stop() } },
  })

  // ---- Drag to count, with inertia ----
  const consume = (delta: number) => {
    const st = s.current
    st.carry += delta
    const threshold = cfg.current.sensitivity
    while (Math.abs(st.carry) >= threshold) {
      const dir = Math.sign(st.carry)
      st.carry -= dir * threshold
      if (!step(dir, true)) { st.carry = 0; return false }
    }
    return true
  }
  const dragDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!cfg.current.dragToCount || e.button !== 0) return
    stop(); stopInertia()
    e.currentTarget.setPointerCapture(e.pointerId)
    s.current.drag = { id: e.pointerId, y: e.clientY, t: nowMs(), v: 0 }
    e.currentTarget.setAttribute('data-grabbing', '')
  }
  const dragMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = s.current.drag
    if (!d || d.id !== e.pointerId) return
    const now = nowMs()
    const dy = d.y - e.clientY
    const dt = Math.max(8, now - d.t)
    d.v = d.v * 0.35 + (dy / dt) * 0.65
    d.y = e.clientY
    d.t = now
    consume(dy)
  }
  const dragEnd = (e: PointerEvent<HTMLDivElement>) => {
    const st = s.current
    const d = st.drag
    if (!d || e.pointerId !== d.id) return
    const v = nowMs() - d.t < 90 ? d.v : 0
    st.drag = null
    e.currentTarget.removeAttribute('data-grabbing')
    const inertia = cfg.current.inertia
    if (reduced() || e.type !== 'pointerup' || inertia === 0) { stopInertia(); return }
    st.velocity = clamp(v, -1.5, 1.5) * inertia / 100
    let last = nowMs()
    let travel = 0
    const glide = (now: number) => {
      const dt = Math.min(32, now - last)
      last = now
      st.velocity *= Math.exp(-dt / 105)
      const delta = st.velocity * dt
      travel += Math.abs(delta)
      if (Math.abs(st.velocity) < 0.025 || travel > cfg.current.sensitivity * 4 || !consume(delta)) { stopInertia(); return }
      st.raf = requestAnimationFrame(glide)
    }
    st.raf = requestAnimationFrame(glide)
  }
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (cfg.current.disabled || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    stopInertia()
    if (e.key === 'Home' || e.key === 'End') {
      const next = e.key === 'Home' ? cfg.current.min : cfg.current.max
      if (next !== current.current) { current.current = next; setRef.current(next) } else hitLimit(e.key === 'Home' ? -1 : 1, true)
    } else step(e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 1 : -1, true)
  }

  // A disabled drag setting, an unmount or a new value never leaves a timer or a glide running.
  useEffect(() => { const st = s.current; return () => { clearTimeout(st.timeout); clearInterval(st.interval); cancelAnimationFrame(st.raf) } }, [])
  useEffect(() => { if (!live.dragToCount) { const st = s.current; st.drag = null; stopInertia() } })

  return (
    <div {...nativeProps(native)} ref={mergeRefs(root, forwardedRef)} className={className ? `${styles.root} ${className}` : styles.root} data-size={size} style={{ ...native.style, ['--n' as string]: cols } as CSSProperties}>
      <button type="button" className={styles.step} aria-label={decrementLabel} aria-disabled={disabled || value <= min} {...button(-1)}>
        <svg className={styles.symbol} viewBox="0 0 18 18" aria-hidden><path d="M4 9h10" /></svg>
      </button>
      <div
        ref={valueEl} className={styles.value} role="spinbutton" tabIndex={disabled ? -1 : 0} aria-label={label} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} aria-disabled={disabled || undefined}
        data-drag={live.dragToCount ? '' : undefined}
        onPointerDown={dragDown} onPointerMove={dragMove} onPointerUp={dragEnd} onPointerCancel={dragEnd} onLostPointerCapture={dragEnd} onKeyDown={keys}
      >
        <div className={styles.digits} aria-hidden>
          {Array.from({ length: cols }, (_, i) => <div key={i} ref={(el) => { columns.current[i] = el }} className={styles.column} />)}
        </div>
      </div>
      <button type="button" className={styles.step} aria-label={incrementLabel} aria-disabled={disabled || value >= max} {...button(1)}>
        <svg className={styles.symbol} viewBox="0 0 18 18" aria-hidden><path d="M4 9h10M9 4v10" /></svg>
      </button>
    </div>
  )
}
