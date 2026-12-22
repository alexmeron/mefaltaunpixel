import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { PROGRESS_DEFAULTS as D } from './Progress.defaults'
import { ProgressEngine } from './progressEngine'
import type { ProgressTuning } from './progressEngine'
import type { MagmaProgressProps } from './MagmaProgress.types'
import styles from './MagmaProgress.module.css'
import { useMotionMode, useMotionProps } from '../../foundations/motionMode'
import { mergeRefs, nativeProps } from '../_internal/props'

/**
 * Magma Progress. The edge of the bar is a liquid: it stretches while the value advances, bulges with inertia, and at 100%
 * a green wave washes over the bar. The physics live in a class outside React, so re-rendering never restarts them; the
 * frame loop runs only while something moves and is cancelled, with its ResizeObserver, on unmount.
 */
export function MagmaProgress(rawProps: MagmaProgressProps) {
  const { ref: forwardedRef, ...native } = rawProps
  const {  value = D.value, height = D.height, fluidity = D.fluidity, bodyMotion = D.bodyMotion, amplitude = D.amplitude,
  viscosity = D.viscosity, surfaceTension = D.surfaceTension, colorTransition = D.colorTransition, slowMotion = false, label, className,
} = useMotionProps('progress', rawProps)
  const straight = useMotionMode(rawProps.motion) === 'standard'
  const clipId = `pg-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const track = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const body = useRef<SVGPathElement>(null)
  const mask = useRef<SVGPathElement>(null)
  const green = useRef<SVGPathElement>(null)
  const [engine] = useState(() => new ProgressEngine())
  const wake = useRef<() => void>(() => {})
  const live = useRef({ tuning: { fluidity, bodyMotion, amplitude, viscosity, surfaceTension, colorTransition, straight } as ProgressTuning, slow: slowMotion, reduced: false, value })

  useLayoutEffect(() => {
    live.current.tuning = { fluidity, bodyMotion, amplitude, viscosity, surfaceTension, colorTransition, straight }
    live.current.slow = slowMotion
    live.current.value = value
  })

  useEffect(() => {
    const el = track.current
    if (!el) return
    const q = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => { live.current.reduced = q.matches; wake.current() }
    live.current.reduced = q.matches
    q.addEventListener('change', sync)

    let raf = 0
    let last = 0
    let ready = false
    const paint = () => {
      const l = live.current
      const d = engine.paths(l.tuning.colorTransition, l.reduced, l.tuning.straight)
      body.current?.setAttribute('d', d.body); mask.current?.setAttribute('d', d.mask); green.current?.setAttribute('d', d.green)
    }
    const measure = () => {
      if (!engine.measure(el.clientWidth, el.clientHeight)) return false
      svg.current?.setAttribute('viewBox', `0 0 ${engine.W} ${engine.H}`)
      return true
    }
    const tick = (now: number) => {
      const l = live.current
      const dt = Math.min(0.04, last ? (now - last) / 1000 : 0) / (l.slow ? 3 : 1)
      last = now
      if (!measure()) { raf = 0; return } // hidden: the ResizeObserver wakes it when it has a size again
      if (!ready) { engine.settle(l.value / 100); ready = true }
      const moving = engine.step(dt, l.tuning, l.reduced)
      paint()
      raf = moving ? requestAnimationFrame(tick) : 0
    }
    wake.current = () => { if (!raf) { last = 0; raf = requestAnimationFrame(tick) } }

    if (measure()) { engine.settle(live.current.value / 100); ready = true; paint(); wake.current() }
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => wake.current()) : null
    ro?.observe(el)
    return () => { cancelAnimationFrame(raf); raf = 0; ro?.disconnect(); q.removeEventListener('change', sync); wake.current = () => {} }
  }, [engine])

  // A new value or tuning wakes the loop; the engine itself keeps its state.
  useEffect(() => { engine.nudge(value / 100); wake.current() }, [engine, value])
  useEffect(() => { wake.current() }, [fluidity, bodyMotion, amplitude, viscosity, surfaceTension, colorTransition, slowMotion, straight])
  const now = Math.floor(Math.max(0, Math.min(100, value)) + 0.00001)
  return (
    <div
      {...nativeProps(native)} ref={mergeRefs(track, forwardedRef)} className={`${styles.root} ${className ?? ''}`} style={{ ...native.style, height }}
      role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={now} aria-label={label}
    >
      <svg ref={svg} className={styles.svg} viewBox="0 0 320 14" aria-hidden>
        <defs><clipPath id={clipId}><path ref={mask} /></clipPath></defs>
        <path ref={body} className={styles.body} />
        <path ref={green} className={styles.green} clipPath={`url(#${clipId})`} />
      </svg>
    </div>
  )
}
