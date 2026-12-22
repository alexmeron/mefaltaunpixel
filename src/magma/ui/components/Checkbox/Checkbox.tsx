import { useEffect, useId, useLayoutEffect, useRef, type PointerEvent } from 'react'
import { useControllable } from '../_internal/useControllable'
import { mergeRefs, nativeProps, pick } from '../_internal/props'
import {
  CHECKBOX_DEFAULTS, CHECKBOX_PRESETS, CHECKBOX_RADII, CHECKBOX_SIZES,
} from './Checkbox.defaults'
import type { CheckboxProps, CheckboxValue } from './Checkbox.types'
import { clamp, liquidPath, markPath, mix, smooth, spring } from './checkboxPhysics'
import styles from './Checkbox.module.css'
import { useMotionProps } from '../../foundations/motionMode'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
/** 0 unchecked, 1 checked, 2 mixed: the reference's numbering. */
const code = (v: CheckboxValue) => (v === 'mixed' ? 2 : v ? 1 : 0)

/**
 * Magma Checkbox. A native input drives state and accessibility; the box is an SVG with a liquid fill that grows
 * from where it was pressed, a check drawn by stroke-dashoffset and a morph between dash and check.
 * Props left out come from CHECKBOX_DEFAULTS.
 */
export function Checkbox(rawProps: CheckboxProps) {
  const {  label, 'aria-label': ariaLabel, checked, defaultChecked = false, onCheckedChange,
  size = CHECKBOX_DEFAULTS.size, shape = CHECKBOX_DEFAULTS.shape, disabled = CHECKBOX_DEFAULTS.disabled, accent = CHECKBOX_DEFAULTS.accent,
  preset = CHECKBOX_DEFAULTS.preset, liquid, animated, press, duration, viscosity, elasticity, amplitude, pressure, className,
  ref: forwardedRef, ...native
} = useMotionProps('checkbox', rawProps)
  const base = CHECKBOX_PRESETS[preset]
  const cfg = useRef(base)
  const resolved = {
    preset, liquid: liquid ?? base.liquid, animated: animated ?? base.animated, press: press ?? base.press,
    duration: duration ?? base.duration, viscosity: viscosity ?? base.viscosity, elasticity: elasticity ?? base.elasticity,
    amplitude: amplitude ?? base.amplitude, pressure: pressure ?? base.pressure,
  }
  useLayoutEffect(() => { cfg.current = resolved })
  const [value, setValue] = useControllable<CheckboxValue>(checked, defaultChecked, (v) => onCheckedChange?.(v === true))
  const id = useId().replace(/:/g, '')

  const input = useRef<HTMLInputElement>(null)
  const box = useRef<HTMLSpanElement>(null)
  const fluid = useRef<SVGPathElement>(null)
  const baseEl = useRef<SVGRectElement>(null)
  const mark = useRef<SVGPathElement>(null)
  // Animation state lives outside React: it changes every frame.
  const sim = useRef({ fill: 0, mark: 0, morph: 1, x: 12, y: 12, cx: 12, cy: 12, frame: 0, prev: -1, press: null as Animation | null })

  const draw = (t: number) => {
    const s = sim.current
    const f = clamp(s.fill)
    fluid.current?.setAttribute('d', f < 0.001 ? '' : f > 0.999 || !cfg.current.liquid ? 'M-2 -2H26V26H-2Z' : liquidPath(f, s.cx, s.cy, t, cfg.current.amplitude))
    if (fluid.current) fluid.current.style.opacity = String(cfg.current.liquid ? 1 : f)
    if (baseEl.current) baseEl.current.style.strokeOpacity = String(1 - f)
    if (mark.current) {
      mark.current.setAttribute('d', markPath(s.morph))
      mark.current.style.strokeDasharray = '1'
      mark.current.style.strokeDashoffset = String(1 - clamp(s.mark))
      mark.current.style.opacity = String(clamp(s.mark * 4))
    }
  }

  // Runs the transition whenever the value changes, from any source (click, keyboard or the parent).
  useLayoutEffect(() => {
    const s = sim.current
    const next = code(value)
    if (input.current) input.current.indeterminate = next === 2
    const old = s.prev
    s.prev = next
    if (old === next) return
    cancelAnimationFrame(s.frame)
    const instant = old === -1 || reducedMotion()
    const c = cfg.current
    const target = next ? 1 : 0
    const m = next === 2 ? 0 : 1
    const f0 = s.fill, p0 = s.mark, m0 = s.morph
    const start = performance.now()
    const dur = c.duration
    if (next && !old) { s.cx = s.x; s.cy = s.y }
    if (!next) s.cx = s.cy = 12
    s.x = s.y = 12
    const run = (now: number) => {
      const t = instant ? 1 : clamp((now - start) / dur)
      if (old > 0 && next) {
        s.fill = mix(f0, 1, smooth(t))
        s.mark = mix(p0, 1, smooth(t))
        s.morph = mix(m0, m, clamp(mix(smooth(t), spring(t, 6.5, 9), c.elasticity / 100)))
      } else if (next) {
        const v = c.viscosity / 100
        const ft = clamp(t / (0.66 + v * 0.23))
        const ease = 1 - (1 - ft) ** (1.75 - v * 0.55)
        s.fill = mix(f0, 1, ease)
        s.mark = mix(p0, 1, c.animated ? 1 - (1 - clamp((t - 0.19) / 0.68)) ** 2.4 : ease)
        s.morph = m
      } else {
        s.mark = mix(p0, 0, c.animated ? smooth(t / 0.46) : smooth(t))
        s.fill = mix(f0, 0, smooth((t - 0.1) / 0.9))
      }
      if (t >= 1) { s.fill = s.mark = target; s.morph = m }
      draw(t)
      if (t < 1) s.frame = requestAnimationFrame(run)
    }
    run(start)
  }, [value])
  useEffect(() => () => { cancelAnimationFrame(sim.current.frame); sim.current.press?.cancel() }, [])

  // ---- Press feedback ----------------------------------------------------------------------
  const press_ = () => {
    const c = cfg.current
    if (!c.press || reducedMotion() || !box.current) return
    const s = sim.current
    s.press?.cancel()
    s.press = box.current.animate([{ transform: 'scale(1)' }, { transform: `scale(${1 - 0.002 * c.pressure})` }], { duration: 95, fill: 'forwards', easing: 'ease-out' })
  }
  const release = () => {
    const s = sim.current
    if (!s.press || !box.current) return
    const transform = getComputedStyle(box.current).transform
    s.press.cancel()
    s.press = null
    if (reducedMotion()) return
    box.current.animate([{ transform }, { transform: `scale(${1 + cfg.current.elasticity * 0.0016})`, offset: 0.52 }, { transform: 'scale(1)' }], { duration: 285, easing: 'cubic-bezier(.2,.7,.2,1)' })
  }
  const onPointerDown = (e: PointerEvent) => {
    if (disabled || !box.current) return
    const r = box.current.getBoundingClientRect()
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
    sim.current.x = inside ? clamp((e.clientX - r.left) / r.width) * 24 : 12
    sim.current.y = inside ? clamp((e.clientY - r.top) / r.height) * 24 : 12
    press_()
  }

  const px = CHECKBOX_SIZES[size]
  const rx = CHECKBOX_RADII[shape]
  const clipId = `${id}-clip`
  return (
    <label
      className={[styles.cb, accent && styles.accent, disabled && styles.disabled, className].filter(Boolean).join(' ')}
      onPointerDown={onPointerDown} onPointerUp={release} onPointerCancel={release} onPointerLeave={release}
    >
      <input
        {...nativeProps(native)} {...pick(native, ['id', 'name', 'value', 'required', 'form'])}
        ref={mergeRefs(input, forwardedRef)} type="checkbox" className={styles.input} checked={value === true} disabled={disabled} aria-label={ariaLabel ?? label}
        aria-checked={value === 'mixed' ? 'mixed' : value}
        onBlur={(e) => { release(); native.onBlur?.(e) }}
        onKeyDown={(e) => { if (e.key === ' ' && !e.repeat) { sim.current.x = sim.current.y = 12; press_() } native.onKeyDown?.(e) }}
        onKeyUp={(e) => { release(); native.onKeyUp?.(e) }}
        onChange={(e) => { setValue(value === 'mixed' ? true : e.target.checked); native.onChange?.(e) }}
      />
      <span ref={box} className={styles.box} style={{ ['--size' as string]: `${px}px`, ['--radius' as string]: `${(rx * px) / 24}px` }}>
        <svg viewBox="0 0 24 24" aria-hidden>
          <defs><clipPath id={clipId}><rect x=".5" y=".5" width="23" height="23" rx={rx} /></clipPath></defs>
          <rect ref={baseEl} className={styles.base} x=".7" y=".7" width="22.6" height="22.6" rx={rx} />
          <g clipPath={`url(#${clipId})`}><path ref={fluid} className={styles.fluid} /></g>
          <path ref={mark} className={styles.mark} pathLength={1} />
        </svg>
      </span>
      {label && <span className={styles.text}>{label}</span>}
    </label>
  )
}
