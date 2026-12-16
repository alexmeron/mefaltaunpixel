import { useEffect, useRef } from 'react'
import { useMotionValue, type MotionValue } from 'motion/react'

/** Physics of one liquid edge. Same model as always: tanh response, viscosity filter, damped mass-spring. */
export interface LiquidParams {
  on: boolean
  amplitude: number
  viscosity: number
  stiffness: number
  damping: number
  mass: number
  velocityRef: number
}

/** Fixed physics substep (s). Keeps the integration stable at any refresh rate. */
const SUBSTEP = 1 / 240
/** How strongly a changing bulge twists the edge into an S shape (px per px/s). */
const WAVE_GAIN = 0.04
/** Share of the amplitude used to squash the liquid when it is pulled past an end. */
const COMPRESSION = 0.5
/** Rubber band stretch (px) that corresponds to a full squash. */
export const MAX_STRETCH = 10

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

interface Update { velocity: number; curvature: number }

/**
 * Simulates one vertical edge of the fill. Reads the edge `position` (percent), writes the
 * geometry (`bulge`, `trail`, `wave`) into MotionValues. No React renders per frame.
 */
export function useLiquidEdge(
  position: MotionValue<number>,
  width: MotionValue<number>,
  squash: MotionValue<number>,
  params: LiquidParams,
  onUpdate?: (state: Update) => void,
) {
  const bulge = useMotionValue(0)
  const trail = useMotionValue(0)
  const wave = useMotionValue(0)
  // `position.jump()` (used while dragging) erases velocity, so mirror it with set() to read its speed.
  const edge = useMotionValue(position.get())
  const config = useRef({ ...params, onUpdate })
  const sim = useRef({ filtered: 0, disp: 0, vel: 0, trail: 0, trailVel: 0, last: 0, raf: 0 })

  useEffect(() => {
    config.current = { ...params, onUpdate }
  })

  useEffect(() => {
    const state = sim.current
    const rest = () => {
      state.filtered = state.disp = state.vel = state.trail = state.trailVel = 0
      bulge.set(0)
      trail.set(0)
      wave.set(0)
    }
    const step = (now: number) => {
      const c = config.current
      const dt = Math.min((now - state.last) / 1000, 0.05)
      state.last = now
      const speed = c.on ? (edge.getVelocity() * width.get()) / 100 : 0
      if (c.on && dt > 0) {
        const a = c.amplitude
        const target = a * Math.tanh(speed / c.velocityRef) - (squash.get() / MAX_STRETCH) * a * COMPRESSION
        const filterTime = 0.008 + c.viscosity * 0.075
        state.filtered += (target - state.filtered) * (1 - Math.exp(-dt / filterTime))
        const n = Math.max(1, Math.ceil(dt / SUBSTEP))
        const h = dt / n
        for (let i = 0; i < n; i++) {
          const acc = (c.stiffness * (state.filtered - state.disp) - c.damping * state.vel) / c.mass
          state.vel += acc * h
          state.disp += state.vel * h
          // The lower half of the edge follows the upper half a beat later: a ripple travels down it.
          const trailAcc = (c.stiffness * 0.55 * (state.disp - state.trail) - c.damping * 0.7 * state.trailVel) / c.mass
          state.trailVel += trailAcc * h
          state.trail += state.trailVel * h
        }
      }
      const limit = c.amplitude * 1.3
      const shown = clamp(state.disp, -limit, limit)
      bulge.set(shown)
      trail.set(clamp(state.trail, -limit, limit))
      wave.set(clamp(state.vel * WAVE_GAIN, -c.amplitude * 0.8, c.amplitude * 0.8))
      c.onUpdate?.({ velocity: speed, curvature: shown })

      const calm =
        Math.abs(state.disp) < 0.02 && Math.abs(state.vel) < 0.2 && Math.abs(state.trail) < 0.02 &&
        Math.abs(state.filtered) < 0.02 && Math.abs(speed) < 1
      if (calm) {
        rest()
        c.onUpdate?.({ velocity: 0, curvature: 0 })
        state.raf = 0
        return
      }
      state.raf = requestAnimationFrame(step)
    }
    const wake = () => {
      if (state.raf || !config.current.on) return
      state.last = performance.now()
      state.raf = requestAnimationFrame(step)
    }
    const offPosition = position.on('change', (v) => { edge.set(v); wake() })
    const offSquash = squash.on('change', wake)
    return () => {
      offPosition()
      offSquash()
      cancelAnimationFrame(state.raf)
      state.raf = 0
    }
  }, [position, edge, squash, bulge, trail, wave, width])

  // Turning the liquid off (or reduced motion) flattens the edge at once.
  useEffect(() => {
    if (params.on) return
    const state = sim.current
    state.filtered = state.disp = state.vel = state.trail = state.trailVel = 0
    bulge.set(0)
    trail.set(0)
    wave.set(0)
  }, [params.on, bulge, trail, wave])

  return { bulge, trail, wave, teleport: (percent: number) => edge.jump(percent) }
}
