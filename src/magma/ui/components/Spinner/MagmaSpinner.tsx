import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { SPINNER_DEFAULTS as D, SPINNER_SIZES } from './Spinner.defaults'
import { initialSpinnerState, spinnerPath, stepSpinner } from './spinnerGeometry'
import type { MagmaSpinnerProps } from './MagmaSpinner.types'
import { nativeProps } from '../_internal/props'
import { useMotionMode } from '../../foundations/motionMode'

const query = () => window.matchMedia('(prefers-reduced-motion: reduce)')

/**
 * Magma Spinner: Liquid Infinity and Liquid Circular. One ribbon runs along its path while its tail stretches and
 * recovers, drawn into a single SVG path every frame. Standard motion keeps the ribbon's length and pace constant. Its state lives in a ref, so changing the variant, size or speed
 * continues the motion instead of restarting it; the frame loop is cancelled on pause, with reduced motion and on unmount.
 */
export function MagmaSpinner(props: MagmaSpinnerProps) {
  const { ref: forwardedRef, motion, ...native } = props
  const calm = useMotionMode(motion) === 'standard'
  const { variant = D.variant, size = D.size, speed = D.speed, paused = D.paused, color = D.color, label, className } = props
  const path = useRef<SVGPathElement>(null)
  const state = useRef(initialSpinnerState())
  const live = useRef({ speed, circular: variant === 'circular', calm })
  const [reduced, setReduced] = useState(false)

  useLayoutEffect(() => { live.current = { speed, circular: variant === 'circular', calm } })
  // Reduced motion freezes the ribbon, like pausing it; the preference is followed live.
  useEffect(() => {
    const q = query()
    const sync = () => setReduced(q.matches)
    sync()
    q.addEventListener('change', sync)
    return () => q.removeEventListener('change', sync)
  }, [])

  const still = paused || reduced
  // Draws the current frame whenever the variant changes or the spinner is still, so it is never empty.
  useLayoutEffect(() => { path.current?.setAttribute('d', spinnerPath(state.current, variant === 'circular', calm)) }, [variant, still, calm])
  useEffect(() => {
    if (still) return
    let raf = 0
    let last = 0
    const tick = (now: number) => {
      const dt = Math.min(0.04, last ? (now - last) / 1000 : 0) * live.current.speed
      last = now
      stepSpinner(state.current, dt, live.current.calm)
      path.current?.setAttribute('d', spinnerPath(state.current, live.current.circular, live.current.calm))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [still])

  const px = SPINNER_SIZES[size]
  return (
    <svg
      {...nativeProps(native)} ref={forwardedRef}
      className={className} width={px} height={px} viewBox="0 0 64 64" style={{ display: 'block', flex: 'none', overflow: 'visible', ...native.style, color: color === 'currentColor' ? native.style?.color : color }}
      {...(label ? { role: 'status', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <path ref={path} fill="currentColor" />
    </svg>
  )
}
