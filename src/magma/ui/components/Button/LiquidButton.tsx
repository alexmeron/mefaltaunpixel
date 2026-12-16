import { motion } from 'motion/react'
import { useEffect, useId, useRef } from 'react'
import { motionTokens } from '../../foundations/motion'
import { LIQUID_BUTTON_DEFAULTS, LIQUID_PHYSICS_DEFAULTS, type LiquidButtonVariant } from './LiquidButton.defaults'
import type { LiquidButtonProps } from './LiquidButton.types'
import { CONTROLLERS, type LiquidCfg, type LiquidController, type LiquidLabels } from './liquidEngine'
import styles from './LiquidButton.module.css'

const DEFAULT_LABELS: Record<LiquidButtonVariant, LiquidLabels> = {
  flood: { idle: 'Download file', busy: 'Downloading {n}%', busyPlain: 'Downloading…', done: 'Downloaded', failed: 'Try again' },
  hold: { idle: 'Hold to delete', busy: 'Keep holding…', busyPlain: 'Keep holding…', done: 'Deleted', failed: 'Hold to delete' },
  feedback: { idle: 'Copy link', busy: 'Copied', busyPlain: 'Copied', done: 'Copied', failed: 'Copy link' },
}

/**
 * Magma Liquid Button. React owns the markup; the liquid is drawn imperatively into the SVG by one of the
 * three interactions in `liquidEngine`. Physics and flags are read every frame, so the inspector acts live.
 */
export function LiquidButton(props: LiquidButtonProps) {
  const {
    variant = LIQUID_BUTTON_DEFAULTS.variant, size = LIQUID_BUTTON_DEFAULTS.size,
    labels, outcome = LIQUID_BUTTON_DEFAULTS.outcome, semantic = LIQUID_BUTTON_DEFAULTS.semantic, autoReset = LIQUID_BUTTON_DEFAULTS.autoReset,
    percentage = LIQUID_BUTTON_DEFAULTS.percentage, accent = LIQUID_BUTTON_DEFAULTS.accent, slow = LIQUID_BUTTON_DEFAULTS.slow, onComplete,
    duration, amplitude, viscosity, tension, spread, transition, holdDuration, holdAmplitude, retract,
    className, disabled, ...rest
  } = props
  const clip = useId().replace(/:/g, '')
  const button = useRef<HTMLButtonElement>(null)
  const fluid = useRef<SVGPathElement>(null)
  const mask = useRef<SVGPathElement>(null)
  const feedback = useRef<SVGPathElement>(null)
  const light = useRef<HTMLSpanElement>(null)
  const dark = useRef<HTMLSpanElement>(null)
  const status = useRef<HTMLSpanElement>(null)
  const geometry = useRef({ W: 210, H: 48 })
  const controller = useRef<LiquidController | null>(null)

  const value: LiquidCfg = {
    ...LIQUID_PHYSICS_DEFAULTS,
    ...Object.fromEntries(Object.entries({ duration, amplitude, viscosity, tension, spread, transition, holdDuration, holdAmplitude, retract }).filter(([, v]) => v !== undefined)),
    semantic, autoReset, percentage, accent, slow, outcome,
  }
  const cfg = useRef<LiquidCfg>(value)
  const complete = useRef(onComplete)
  // Effects run in order, so the controller below always sees the latest values.
  useEffect(() => { cfg.current = value; complete.current = onComplete })
  const text = { ...DEFAULT_LABELS[variant], ...labels }
  const textKey = JSON.stringify(text)

  useEffect(() => {
    const els = { button: button.current, fluid: fluid.current, mask: mask.current, feedback: feedback.current, light: light.current, dark: dark.current, status: status.current }
    if (!els.button || !els.fluid || !els.mask || !els.feedback || !els.light || !els.dark || !els.status) return
    const measure = () => {
      const g = geometry.current
      g.W = els.button!.clientWidth || g.W
      g.H = els.button!.clientHeight || g.H
      els.fluid!.ownerSVGElement?.setAttribute('viewBox', `0 0 ${g.W} ${g.H}`)
    }
    measure()
    const ctrl = CONTROLLERS[variant]({
      surface: els as Parameters<(typeof CONTROLLERS)['flood']>[0]['surface'],
      cfg: () => cfg.current, labels: JSON.parse(textKey) as LiquidLabels, size: () => geometry.current, onComplete: (r) => complete.current?.(r),
    })
    controller.current = ctrl
    const ro = new ResizeObserver(() => { measure(); ctrl.redraw() })
    ro.observe(els.button)
    return () => { ro.disconnect(); ctrl.dispose(); controller.current = null }
    // The semantic, accent and outcome switches restart the interaction, as in the reference.
  }, [variant, semantic, accent, outcome, textKey])

  return (
    <span className={styles.wrap}>
      <motion.button
        {...(rest as object)}
        ref={button}
        type="button"
        disabled={disabled}
        className={className ? `${styles.root} ${className}` : styles.root}
        data-variant={variant}
        data-size={size}
        whileTap={disabled || variant === 'hold' ? undefined : { scale: motionTokens.buttonPress.scale }}
        transition={motionTokens.buttonPress.transition}
      >
        <svg className={styles.surface} viewBox="0 0 210 48" aria-hidden>
          <defs><clipPath id={`lq-${clip}`}><path ref={mask} /></clipPath></defs>
          <path ref={fluid} className={styles.fluid} />
          <path ref={feedback} className={styles.feedback} clipPath={`url(#lq-${clip})`} />
        </svg>
        <span ref={light} className={`${styles.label} ${styles.light}`} />
        <span ref={dark} className={`${styles.label} ${styles.dark}`} aria-hidden />
      </motion.button>
      <span ref={status} className={styles.status} role="status" />
    </span>
  )
}
