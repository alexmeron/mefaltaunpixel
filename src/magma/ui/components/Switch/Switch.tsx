import { Switch as BaseSwitch } from '@base-ui/react/switch'
import { useEffect, useImperativeHandle, useLayoutEffect, useRef, type Ref } from 'react'
import { SWITCH_DEFAULTS } from './Switch.defaults'
import { useControllable } from '../_internal/useControllable'
import { mergeRefs, nativeProps, pick } from '../_internal/props'
import { useEvent } from '../_internal/useEvent'
import { BOX_HEIGHT, REFERENCE_SPAN, clamp, dropPath, restState, step, type LiquidPhysicsParams } from './liquidPhysics'
import type { SwitchProps, SwitchSize } from './Switch.types'
import styles from './Switch.module.css'
import { useMotionProps } from '../../foundations/motionMode'

/** Track dimensions in px. Must mirror the CSS sizes in Switch.module.css. */
const DIMENSIONS: Record<SwitchSize, { width: number; height: number }> = {
  sm: { width: 28, height: 16 },
  md: { width: 36, height: 20 },
  lg: { width: 44, height: 24 },
  xl: { width: 56, height: 30 },
}
/** Past this much travel (px) a press becomes a drag. */
const DRAG_THRESHOLD = 5

export function Switch(rawProps: SwitchProps) {
  const {  size = 'md',
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  amplitude = SWITCH_DEFAULTS.amplitude,
  viscosity = SWITCH_DEFAULTS.viscosity,
  stiffness = SWITCH_DEFAULTS.stiffness,
  damping = SWITCH_DEFAULTS.damping,
  mass = SWITCH_DEFAULTS.mass,
  velocityRef = SWITCH_DEFAULTS.velocityRef,
  adhesion = SWITCH_DEFAULTS.adhesion,
  impact = SWITCH_DEFAULTS.impact,
  tension = SWITCH_DEFAULTS.tension,
  asymmetry = SWITCH_DEFAULTS.asymmetry,
  accent = false,
  timeScale = 1,
  onLiquidUpdate,
  controlRef,
  name,
  required,
  label,
  className,
  'aria-label': ariaLabel,
  ref: forwardedRef,
  ...native
} = useMotionProps('switch', rawProps)
  const [checked, setChecked] = useControllable(checkedProp, defaultChecked, onCheckedChange)

  const { width, height } = DIMENSIONS[size]
  const boxWidth = (BOX_HEIGHT * width) / height
  const span = boxWidth - BOX_HEIGHT

  const rootRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const params: LiquidPhysicsParams = { amplitude, viscosity, stiffness, damping, mass, velocityRef, adhesion, impact, tension, asymmetry }
  const cfg = useRef({ params, span, width, boxWidth, timeScale, onLiquidUpdate, setChecked })
  const live = useRef({
    s: restState(checked),
    on: checked,
    raf: 0,
    last: 0,
    manual: false,
    dragging: false,
    pointer: null as number | null,
    startX: 0,
    startValue: 0,
    travel: 1,
    previousTime: 0,
    dragVelocity: 0,
    suppressClick: false,
  })

  // Latest props, read by the frame loop.
  useLayoutEffect(() => {
    cfg.current = { params, span, width, boxWidth, timeScale, onLiquidUpdate, setChecked }
  })

  /** Draws one frame straight into the DOM: no React render per frame. */
  const draw = () => {
    const { s, dragging, dragVelocity } = live.current
    const c = cfg.current
    pathRef.current?.setAttribute('d', dropPath(s, c.params, c.span))
    rootRef.current?.style.setProperty('--u', String(clamp(s.x, 0, 1)))
    c.onLiquidUpdate?.({
      velocity: (Math.abs(dragging ? dragVelocity : s.v) * REFERENCE_SPAN * c.width) / (c.span + BOX_HEIGHT),
      curvature: Math.abs(clamp(s.bulge, -38, 38)),
    })
  }

  const frame = (now: number) => {
    const L = live.current
    const c = cfg.current
    const dt = clamp((now - L.last) / 1000, 0.0001, 0.04) * c.timeScale
    L.last = now
    let active = false
    if (!L.manual) {
      if (L.dragging && now - L.previousTime > 40) L.dragVelocity *= Math.exp(-dt * 30)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      active = step(L.s, c.params, { dt, target: Number(L.on), dragging: L.dragging, dragVelocity: L.dragVelocity, reduced })
      draw()
      if (!active) rootRef.current?.style.removeProperty('--u') // the stylesheet (data-checked) owns the colours again
    }
    L.raf = active ? requestAnimationFrame(frame) : 0
  }

  const wake = () => {
    const L = live.current
    if (L.raf) return
    L.last = performance.now()
    L.raf = requestAnimationFrame(frame)
  }

  /** The reference's setChecked: remember where the drop is and whether to fire the landing kick. */
  const retarget = (value: boolean) => {
    const L = live.current
    L.on = value
    L.s.armed = Math.abs(L.s.x - Number(value)) > 0.055
    wake()
  }

  // A change of `checked` that did not come from a press or drag: spring to it.
  const previous = useRef(checked)
  const follow = useEvent(retarget)
  useLayoutEffect(() => {
    if (previous.current === checked) return
    previous.current = checked
    follow(checked)
  }, [checked, follow])

  useEffect(() => () => cancelAnimationFrame(live.current.raf), [])

  useImperativeHandle(controlRef, () => ({
    preview(value) {
      const L = live.current
      L.manual = true
      Object.assign(L.s, restState(false), { x: 0.5, memory: 0.5, bulge: value * 0.34 })
      draw()
    },
    resume() {
      const L = live.current
      L.manual = false
      L.s.armed = true
      wake()
    },
  }))

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const L = live.current
    if (disabled || e.button !== 0 || L.pointer !== null) return
    L.manual = false
    L.suppressClick = false
    L.pointer = e.pointerId
    e.currentTarget.setPointerCapture(e.pointerId)
    L.dragging = false
    L.startX = e.clientX
    L.startValue = L.s.x
    L.travel = (e.currentTarget.getBoundingClientRect().width * cfg.current.span) / cfg.current.boxWidth
    L.previousTime = performance.now()
    L.dragVelocity = 0
  }

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const L = live.current
    if (e.pointerId !== L.pointer) return
    const delta = e.clientX - L.startX
    const now = performance.now()
    if (Math.abs(delta) > DRAG_THRESHOLD) { L.dragging = true; L.s.armed = false }
    if (L.dragging) {
      const next = clamp(L.startValue + delta / L.travel, 0, 1)
      L.dragVelocity = clamp((next - L.s.x) / Math.max(0.006, (now - L.previousTime) / 1000), -20, 20)
      L.s.x = next
      L.s.v = 0
      L.previousTime = now
      draw()
      wake()
    }
  }

  const release = (e: React.PointerEvent<HTMLElement>, cancel: boolean) => {
    const L = live.current
    if (e.pointerId !== L.pointer) return
    if (cancel) {
      L.suppressClick = true
      retarget(L.on)
    } else if (L.dragging) {
      // Snap to the nearest state.
      L.s.x = clamp(L.startValue + (e.clientX - L.startX) / L.travel, 0, 1)
      L.s.v = 0
      const next = L.s.x >= 0.5
      L.suppressClick = true
      retarget(next)
      if (next !== checked) cfg.current.setChecked(next)
    }
    L.pointer = null
    L.dragging = false
    L.dragVelocity = 0
    wake()
  }

  // A drag already decided the state: the click that follows it must not toggle again.
  const onClickCapture = (e: React.MouseEvent<HTMLElement>) => {
    const L = live.current
    if (L.suppressClick && e.detail !== 0) {
      e.stopPropagation()
      e.preventDefault()
    }
    L.suppressClick = false
  }

  // Resting drop, for the first paint and the server render.
  const rest = dropPath(restState(checked), { asymmetry }, span)

  const control = (
    <BaseSwitch.Root
      {...nativeProps(native)}
      {...pick(native, ['id', 'form', 'value'])}
      ref={mergeRefs<HTMLElement>(rootRef, forwardedRef as Ref<HTMLElement>)}
      checked={checked}
      onCheckedChange={setChecked}
      disabled={disabled}
      name={name}
      required={required}
      aria-label={label ? undefined : ariaLabel}
      className={label ? styles.root : `${styles.root} ${className ?? ''}`}
      data-size={size}
      data-accent={accent || undefined}
      onPointerDown={(e) => { onPointerDown(e); native.onPointerDown?.(e as never) }}
      onPointerMove={(e) => { onPointerMove(e); native.onPointerMove?.(e as never) }}
      onPointerUp={(e) => { release(e, false); native.onPointerUp?.(e as never) }}
      onPointerCancel={(e) => { release(e, true); native.onPointerCancel?.(e as never) }}
      onLostPointerCapture={(e) => release(e, true)}
      onClickCapture={(e) => { onClickCapture(e); native.onClickCapture?.(e as never) }}
    >
      <svg className={styles.drop} viewBox={`0 0 ${boxWidth} ${BOX_HEIGHT}`} preserveAspectRatio="none" aria-hidden>
        <path ref={pathRef} className={styles.blob} d={rest} />
      </svg>
    </BaseSwitch.Root>
  )

  if (!label) return control
  return (
    <label className={`${styles.label} ${className ?? ''}`} data-disabled={disabled || undefined}>
      {control}
      <span>{label}</span>
    </label>
  )
}
