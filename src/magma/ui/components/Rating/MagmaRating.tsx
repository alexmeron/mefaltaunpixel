import { useEffect, useRef } from 'react'
import { useControllable } from '../_internal/useControllable'
import { RATING_DEFAULTS } from './Rating.defaults'
import { createRating, type RatingEngine, type RatingParams } from './engine'
import type { MagmaRatingProps } from './MagmaRating.types'
import styles from './MagmaRating.module.css'
import { useMotionMode, useMotionProps } from '../../foundations/motionMode'
import { nativeProps } from '../_internal/props'

/**
 * Magma Rating: five stars on a canvas with spring physics. Hover previews, click or drag confirms, and a
 * confirmation bursts with the particles of the Heart in Animated Icons. The motion is the reference's, so it
 * lives in engine.ts and never in CSS transitions.
 */
export function MagmaRating(rawProps: MagmaRatingProps) {
  const {
  label, variant = RATING_DEFAULTS.variant, value, defaultValue = RATING_DEFAULTS.value, onValueChange, step = RATING_DEFAULTS.step,
  size = RATING_DEFAULTS.size, color = RATING_DEFAULTS.color, showValue = RATING_DEFAULTS.showValue, readOnly = RATING_DEFAULTS.readOnly,
  disabled = RATING_DEFAULTS.disabled, stiffness = RATING_DEFAULTS.stiffness, damping = RATING_DEFAULTS.damping,
  elasticity = RATING_DEFAULTS.elasticity, formatValue = String, className,
  } = useMotionProps('rating', rawProps)
  const { ref: forwardedRef, ...native } = rawProps
  const calm = useMotionMode(rawProps.motion) === 'standard'
  const [score, setScore] = useControllable<number>(value, defaultValue, onValueChange)
  const canvas = useRef<HTMLCanvasElement>(null)
  const out = useRef<HTMLSpanElement>(null)
  const engine = useRef<RatingEngine | null>(null)
  const params = useRef<RatingParams>({ variant, step, stiffness, damping, elasticity, locked: disabled || readOnly, calm })
  const live = useRef({ commit: setScore, format: formatValue, score })

  useEffect(() => { live.current = { commit: setScore, format: formatValue, score } })
  useEffect(() => {
    params.current = { variant, step, stiffness, damping, elasticity, locked: disabled || readOnly, calm }
    engine.current?.update()
  }, [variant, step, stiffness, damping, elasticity, disabled, readOnly, calm])
  useEffect(() => {
    engine.current = createRating(canvas.current!, () => params.current, {
      onCommit: (v) => live.current.commit(v),
      onDisplay: (v) => { if (out.current) out.current.textContent = live.current.format(v) },
    }, live.current.score)
    return () => { engine.current?.destroy(); engine.current = null }
  }, [])
  useEffect(() => { engine.current?.setValue(score) }, [score])
  // A coarser precision snaps the score to the new step.
  useEffect(() => { const snapped = Math.round(score / step) * step; if (snapped !== score) live.current.commit(snapped) }, [step, score])
  useEffect(() => { engine.current?.refresh() }, [showValue, formatValue])

  const locked = disabled || readOnly
  return (
    <div {...nativeProps(native)} ref={forwardedRef} className={[styles.root, className].filter(Boolean).join(' ')} data-size={size} data-color={color} data-disabled={disabled || undefined}>
      <canvas
        ref={canvas} className={styles.canvas} width={680} height={188} role="slider" aria-label={label}
        aria-valuemin={0} aria-valuemax={RATING_DEFAULTS.max} aria-valuenow={score} aria-valuetext={`${formatValue(score)} / ${RATING_DEFAULTS.max}`}
        aria-disabled={disabled} aria-readonly={readOnly} tabIndex={disabled ? -1 : 0} data-locked={locked || undefined}
      />
      {showValue && <output className={styles.value} aria-hidden="true"><span ref={out} /><small>/ {RATING_DEFAULTS.max}</small></output>}
    </div>
  )
}
