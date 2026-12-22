import { Tooltip } from '@base-ui/react/tooltip'
import { Lock, LockOpen } from 'lucide-react'
import { animate, motion, type MotionValue, type Transition, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { motionTokens as magmaTokens, standardMotionTokens } from '../../foundations/motion'
import { useControllable } from '../_internal/useControllable'
import { AnimatedNumber, formatNumber } from './AnimatedNumber'
import { SLIDER_DEFAULTS, SLIDER_INTERACTION_DEFAULTS } from './Slider.defaults'
import { MAX_STRETCH, useLiquidEdge } from './liquid'
import type { SliderProps } from './Slider.types'
import scope from '../../scope.module.css'
import styles from './Slider.module.css'
import { useMotionMode, useMotionProps } from '../../foundations/motionMode'
import { mergeRefs, nativeProps } from '../_internal/props'

/** Pointer travel (px) before a press becomes a drag. */
const CLICK_THRESHOLD = 3
/** Rubber band: resistance grows smoothly (tanh) with the distance dragged past an end. */
const RUBBER_SCALE = 90
/** Gap (px) kept between the handle and the label / value text. */
const HANDLE_BUFFER = 10
/** A press this close (px) to a range edge grabs that edge; farther inside the interval grabs the whole range. */
const EDGE_GRAB = 14
/** Speed of the pointer while Shift is held. */
const PRECISION = 0.1

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

function decimalsOf(n: number) {
  const [, fraction = ''] = String(n).split('.')
  return fraction.length
}

type Points = [number, number]
type Which = 'a' | 'b'
type Target = Which | 'both'
type Edge = { b: number; t: number; s: number } | null

interface Gesture {
  pointerId: number
  startX: number
  startY: number
  left: number
  width: number
  isDrag: boolean
  target: Target
  startA: number
  startB: number
  /** Relative mapping: value at the anchor pointer position, and the pointer position. */
  anchorX: number
  anchorRaw: number
  factor: number
  /** Current unclamped value under the (scaled) pointer. */
  raw: number
  /** Value under the pointer when the drag began (for dragging a whole range). */
  raw0: number
}

/** Four anchors down the edge, joined by a smooth (Catmull-Rom) cubic spline. A null edge is a straight line. */
function edgeAnchors(x: number, edge: Edge) {
  return edge ? [x, x + edge.b * 1.1 + edge.s, x + edge.t * 1.2 - edge.s * 0.8, x] : [x, x, x, x]
}
function curves(xs: number[], ys: number[]) {
  let d = ''
  for (let i = 0; i < 3; i++) {
    const prev = Math.max(i - 1, 0)
    const next = Math.min(i + 2, 3)
    d += `C${xs[i] + (xs[i + 1] - xs[prev]) / 6} ${ys[i] + (ys[i + 1] - ys[prev]) / 6} ${xs[i + 1] - (xs[next] - xs[i]) / 6} ${ys[i + 1] - (ys[next] - ys[i]) / 6} ${xs[i + 1]} ${ys[i + 1]}`
  }
  return d
}
type Locks = [boolean, boolean]

function buildPath(left: [number, Edge], right: [number, Edge], h: number) {
  const ys = [0, h / 3, (h * 2) / 3, h]
  const r = edgeAnchors(right[0], right[1])
  const l = edgeAnchors(left[0], left[1])
  return `M${l[0]} 0H${r[0]}${curves(r, ys)}H${l[3]}${curves([...l].reverse(), [...ys].reverse())}Z`
}

export function Slider(rawProps: SliderProps) {
  const { ref: forwardedRef, ...native } = rawProps
  const props = useMotionProps('slider', rawProps)
  const mt = useMotionMode(rawProps.motion) === 'standard' ? standardMotionTokens : magmaTokens
  const {
    label,
    min = 0,
    max = 100,
    step = 1,
    unit,
    disabled = false,
    liquid = SLIDER_DEFAULTS.liquid,
    amplitude = SLIDER_DEFAULTS.amplitude,
    viscosity = SLIDER_DEFAULTS.viscosity,
    stiffness = SLIDER_DEFAULTS.stiffness,
    damping = SLIDER_DEFAULTS.damping,
    mass = SLIDER_DEFAULTS.mass,
    velocityRef = SLIDER_DEFAULTS.velocityRef,
    accent = false,
    animatedNumbers = SLIDER_INTERACTION_DEFAULTS.animatedNumbers,
    editable = SLIDER_INTERACTION_DEFAULTS.editable,
    precisionMode = SLIDER_INTERACTION_DEFAULTS.precisionMode,
    doubleClickReset = SLIDER_INTERACTION_DEFAULTS.doubleClickReset,
    rubberBanding = SLIDER_INTERACTION_DEFAULTS.rubberBanding,
    dynamicContrast = SLIDER_INTERACTION_DEFAULTS.dynamicContrast,
    hoverFeedback = SLIDER_INTERACTION_DEFAULTS.hoverFeedback,
    guides = SLIDER_INTERACTION_DEFAULTS.guides,
    lockable = SLIDER_INTERACTION_DEFAULTS.lockable,
    lockLabel = 'Lock',
    unlockLabel = 'Unlock',
    formatValue,
    className,
    onLiquidUpdate,
    onInteractStart,
    edgeLabels = { min: 'minimum', max: 'maximum' },
    controlRef,
  } = props
  const variant = props.variant ?? 'default'
  const range = variant === 'range'
  const bipolar = variant === 'bipolar'

  const reduced = useReducedMotion()
  const decimals = Math.max(decimalsOf(step), decimalsOf(min))
  const span = max - min || 1
  const origin = clamp(0, min, max)

  const percentOf = (v: number) => clamp(((v - min) / span) * 100, 0, 100)
  const snap = (raw: number) =>
    clamp(Number((Math.round((raw - min) / step) * step + min).toFixed(decimals)), min, max)
  const originPct = percentOf(origin)
  // One tick per step when there are few; otherwise every 10 %.
  const stepCount = Math.round((max - min) / step)
  const tickCount = stepCount > 0 && stepCount <= 20 ? stepCount : 10
  const ticks = Array.from({ length: tickCount - 1 }, (_, i) => ((i + 1) * 100) / tickCount)

  const [current, setCurrent] = useControllable<number | Points>(
    props.value,
    props.defaultValue ?? (range ? [min, max] : bipolar ? origin : min),
    props.onValueChange as ((value: number | Points) => void) | undefined,
  )
  const a = range ? (current as Points)[0] : (current as number)
  const b = range ? (current as Points)[1] : a
  const percentA = percentOf(a)
  const percentB = percentOf(b)

  // What a double click goes back to: the initial interval or value, or zero for bipolar.
  const initial = useRef<number | Points>(bipolar ? origin : range ? [a, b] : a)

  // Lock: one flag per value. Independent of `disabled`.
  const asLocks = (v: boolean | Locks | undefined): Locks | undefined =>
    v === undefined ? undefined : Array.isArray(v) ? v : [v, v]
  const [lockState, setLockState] = useControllable<Locks>(
    asLocks(props.locked),
    asLocks(props.defaultLocked) ?? [false, false],
    (next) => (props.onLockedChange as ((v: boolean | Locks) => void) | undefined)?.(range ? next : next[0]),
  )
  const isLocked = (which: Which) => (which === 'a' ? lockState[0] : range && lockState[1])
  const lockUi = lockable || lockState[0] || (range && lockState[1])
  const allLocked = lockState[0] && (!range || lockState[1])
  const toggleLock = (which: Which) => setLockState(which === 'a' ? [!lockState[0], lockState[1]] : [lockState[0], !lockState[1]])

  const setPoints = (na: number, nb: number) => {
    if (range) {
      const lo = Math.min(na, nb)
      const hi = Math.max(na, nb)
      if (lo !== a || hi !== b) setCurrent([lo, hi])
    } else if (na !== a) setCurrent(na)
  }

  // `fill*` is the on-screen progress (0-100) of each edge. During a drag it follows the pointer exactly.
  const fillA = useMotionValue(percentA)
  const fillB = useMotionValue(percentB)
  const stretch = useMotionValue(0)
  const shownA = useMotionValue(a)
  const shownB = useMotionValue(b)
  useEffect(() => { shownA.set(a) }, [a, shownA])
  useEffect(() => { shownB.set(b) }, [b, shownB])

  const useHandle = (mv: MotionValue<number>, inward: number) =>
    useTransform(mv, (p) => `clamp(6px, calc(${p}% + ${inward}px), calc(100% - 9px))`)
  const handleA = useHandle(fillA, range ? 5 : -8)
  const handleB = useHandle(fillB, -8)
  const trackWidth = useTransform(stretch, (s) => (s ? `calc(100% + ${Math.abs(s)}px)` : '100%'))
  const trackX = useTransform(stretch, (s) => (s < 0 ? s : 0))

  // Liquid: geometry only. Nothing here touches the value, and nothing re-renders per frame.
  const trackRef = useRef<HTMLDivElement>(null)
  const measuredWidth = useMotionValue(0)
  const measuredHeight = useMotionValue(0)
  const variantRef = useRef({ variant, originPct })
  useEffect(() => { variantRef.current = { variant, originPct } })
  const squashA = useTransform(stretch, (s) => (variantRef.current.variant === 'range' ? Math.min(s, 0) : s))
  const squashB = useTransform(stretch, (s) => (variantRef.current.variant === 'range' ? Math.max(s, 0) : 0))
  const params = { on: liquid && !reduced, amplitude, viscosity, stiffness, damping, mass, velocityRef }
  const edgeA = useLiquidEdge(fillA, measuredWidth, squashA, params, onLiquidUpdate)
  const edgeB = useLiquidEdge(fillB, measuredWidth, squashB, params)

  const fillPath = useTransform(
    [fillA, fillB, measuredWidth, measuredHeight, edgeA.bulge, edgeA.trail, edgeA.wave, edgeB.bulge, edgeB.trail, edgeB.wave],
    ([fa, fb, w, h, ab, at, aw, bb, bt, bw]: number[]) => {
      const x = (p: number) => (clamp(p, 0, 100) / 100) * w
      const A: Edge = { b: ab, t: at, s: aw }
      const B: Edge = { b: bb, t: bt, s: bw }
      const { variant: v, originPct: o } = variantRef.current
      if (v === 'range') return buildPath([x(fa), A], [x(fb), B], h)
      if (v === 'bipolar') {
        const c = x(o)
        const edge = x(fa)
        return edge < c ? buildPath([edge, A], [c, null], h) : buildPath([c, null], [edge, A], h)
      }
      return buildPath([0, null], [x(fa), A], h)
    },
  )
  // The same geometry clips the second text layer, so letters change colour exactly where the liquid is.
  const fillClip = useTransform(fillPath, (d) => `path('${d}')`)

  useLayoutEffect(() => {
    const el = trackRef.current
    if (!el) return
    const measure = () => {
      measuredWidth.set(el.offsetWidth)
      measuredHeight.set(el.offsetHeight)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [measuredWidth, measuredHeight])

  const wrapperRef = useRef<HTMLDivElement>(null)
  // Tooltips render inside the themed root, so they pick up its tokens.
  const tipRoot = useRef<HTMLElement | null>(null)
  useLayoutEffect(() => { tipRoot.current = wrapperRef.current?.closest<HTMLElement>('[data-mg-theme]') ?? null }, [])
  const labelRef = useRef<HTMLSpanElement>(null)
  const valueRef = useRef<HTMLSpanElement>(null)
  const thumbA = useRef<HTMLDivElement>(null)
  const thumbB = useRef<HTMLDivElement>(null)
  const gesture = useRef<Gesture | null>(null)
  const clickTarget = useRef<{ a: number | null; b: number | null }>({ a: null, b: null })

  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [precision, setPrecision] = useState(false)
  // Percent range in which the handle would sit under the label or the value (single-handle variants).
  const [zones, setZones] = useState({ left: 0, right: 100 })

  const moveFill = (mv: MotionValue<number>, to: number, transition: Transition) => {
    if (reduced) mv.jump(to)
    else animate(mv, to, transition)
  }
  const releaseStretch = () => {
    if (stretch.get() === 0) return
    if (reduced) stretch.jump(0)
    else animate(stretch, 0, mt.sliderRelease)
  }

  // Keyboard, typed, reset and controlled changes: follow the value unless a gesture owns the fill.
  useEffect(() => {
    if (gesture.current || clickTarget.current.a === percentA) return
    if (fillA.get() !== percentA) moveFill(fillA, percentA, mt.sliderSettle)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [percentA])
  useEffect(() => {
    if (!range || gesture.current || clickTarget.current.b === percentB) return
    if (fillB.get() !== percentB) moveFill(fillB, percentB, mt.sliderSettle)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [percentB, range])

  useEffect(() => () => { fillA.stop(); fillB.stop(); stretch.stop() }, [fillA, fillB, stretch])

  const measureZones = () => {
    const wrapper = wrapperRef.current
    const labelEl = labelRef.current
    const valueEl = valueRef.current
    if (!wrapper || !labelEl || !valueEl) return
    const box = wrapper.getBoundingClientRect()
    if (!box.width) return
    const l = labelEl.getBoundingClientRect()
    const v = valueEl.getBoundingClientRect()
    setZones({
      left: ((l.right - box.left + HANDLE_BUFFER) / box.width) * 100,
      right: ((v.left - box.left - HANDLE_BUFFER) / box.width) * 100,
    })
  }

  // A blocked attempt: the lock icon shakes sideways (a quick blink under reduced motion).
  const shake = (...which: Which[]) => {
    const nodes = which.flatMap((w) => Array.from(wrapperRef.current?.querySelectorAll(`[data-lock-icon="${w}"]`) ?? []))
    if (!nodes.length) return
    if (reduced) animate(nodes, { opacity: [1, 0.35, 1] }, { duration: 0.24 })
    else animate(nodes, { x: [0, -3, 3, -2, 2, 0] }, { duration: 0.32, ease: 'easeInOut' })
  }

  // ---- Editable value -------------------------------------------------------------------------
  const [editing, setEditing] = useState<Which | null>(null)
  const [draft, setDraft] = useState('')
  const editingRef = useRef<Which | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const startEdit = (which: Which) => {
    if (!editable || disabled) return
    if (isLocked(which)) return shake(which)
    onInteractStart?.()
    editingRef.current = which
    setDraft((which === 'a' ? a : b).toFixed(decimals))
    setEditing(which)
  }
  useLayoutEffect(() => {
    if (editing) inputRef.current?.select()
  }, [editing])

  const finishEdit = (confirm: boolean, refocus = false) => {
    const which = editingRef.current
    if (!which) return
    editingRef.current = null
    setEditing(null)
    if (refocus) (which === 'b' ? thumbB : range ? thumbA : trackRef).current?.focus({ preventScroll: true })
    if (!confirm) return
    const typed = Number(draft.trim().replace(/−/g, '-').replace(',', '.'))
    if (draft.trim() === '' || !Number.isFinite(typed)) return
    const next = snap(typed)
    clickTarget.current = { a: null, b: null }
    if (which === 'a') setPoints(range ? Math.min(next, b) : next, b)
    else setPoints(a, Math.max(next, a))
  }

  // ---- Pointer --------------------------------------------------------------------------------
  const valueAt = (clientX: number, g: Gesture) => min + ((clientX - g.left) / (g.width || 1)) * span

  const rubber = (overValue: number, g: Gesture) => {
    if (!rubberBanding || reduced || !overValue) return 0
    const pastPx = Math.abs(overValue / span) * g.width
    return Math.sign(overValue) * MAX_STRETCH * Math.tanh(pastPx / RUBBER_SCALE)
  }

  const pickTarget = (value: number, clientX: number, g: Gesture): Target => {
    if (!range) return 'a'
    if (value <= a) return 'a'
    if (value >= b) return 'b'
    const px = clientX - g.left
    const toA = Math.abs(px - ((a - min) / span) * g.width)
    const toB = Math.abs(px - ((b - min) / span) * g.width)
    if (Math.min(toA, toB) <= EDGE_GRAB) return toA <= toB ? 'a' : 'b'
    return 'both'
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled || gesture.current || (e.pointerType === 'mouse' && e.button !== 0)) return
    const box = wrapperRef.current?.getBoundingClientRect()
    if (!box) return
    const g: Gesture = {
      pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, left: box.left, width: box.width,
      isDrag: false, target: 'a', startA: a, startB: b, anchorX: e.clientX, anchorRaw: 0, factor: 1, raw: 0, raw0: 0,
    }
    g.target = pickTarget(valueAt(e.clientX, g), e.clientX, g)
    // A locked value never starts a gesture. Moving the whole range needs both ends free.
    const held = (g.target === 'both' ? (['a', 'b'] as Which[]) : [g.target]).filter(isLocked)
    if (held.length) return shake(...held)
    onInteractStart?.()
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* no live pointer (scripted gesture) */ }
    gesture.current = g
    clickTarget.current = { a: null, b: null }
    measureZones()
    setPressed(true)
  }

  /** Applies the current pointer value to the fills and commits the stepped values. */
  const apply = (g: Gesture) => {
    let nextA = g.startA
    let nextB = g.startB
    let over = 0
    let fillTo: [number, number]
    if (g.target === 'both') {
      const shift = g.raw - g.raw0
      const clamped = clamp(shift, min - g.startA, max - g.startB)
      over = shift - clamped
      fillTo = [g.startA + clamped, g.startB + clamped]
      const stepped = Math.round(clamped / step) * step
      nextA = snap(g.startA + stepped)
      nextB = snap(g.startB + stepped)
    } else {
      over = g.raw - clamp(g.raw, min, max)
      const bounded = g.target === 'a' ? clamp(g.raw, min, range ? g.startB : max) : clamp(g.raw, g.startA, max)
      fillTo = g.target === 'a' ? [bounded, g.startB] : [g.startA, bounded]
      if (g.target === 'a') nextA = snap(bounded)
      else nextB = snap(bounded)
    }
    stretch.jump(rubber(over, g))
    // Direct manipulation: no interpolation between the pointer and the fill.
    if (g.target !== 'b') fillA.jump(percentOf(fillTo[0]))
    if (range && g.target !== 'a') fillB.jump(percentOf(fillTo[1]))
    setPoints(nextA, nextB)
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = gesture.current
    if (!g || e.pointerId !== g.pointerId) return
    const factor = precisionMode && e.shiftKey ? PRECISION : 1
    if (!g.isDrag) {
      if (Math.hypot(e.clientX - g.startX, e.clientY - g.startY) <= CLICK_THRESHOLD) return
      g.isDrag = true
      setDragging(true)
      g.raw0 = valueAt(e.clientX, g)
      // A dragged edge goes to the pointer; the whole range keeps its offset from it.
      g.raw = g.raw0
      g.anchorRaw = g.raw
      g.anchorX = e.clientX
      g.factor = factor
      setPrecision(factor !== 1)
    } else if (factor !== g.factor) {
      // Switching speed mid-drag re-anchors at the current value: no jump.
      g.factor = factor
      g.anchorRaw = g.raw
      g.anchorX = e.clientX
      setPrecision(factor !== 1)
    }
    g.raw = g.anchorRaw + ((e.clientX - g.anchorX) / (g.width || 1)) * span * g.factor
    apply(g)
  }

  const finish = (e: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const g = gesture.current
    if (!g || e.pointerId !== g.pointerId) return
    gesture.current = null
    setPressed(false)
    setDragging(false)
    setPrecision(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)

    if (cancelled) {
      setPoints(g.startA, g.startB)
      moveFill(fillA, percentOf(g.startA), mt.sliderSettle)
      if (range) moveFill(fillB, percentOf(g.startB), mt.sliderSettle)
      releaseStretch()
      return
    }
    if (!g.isDrag) {
      // A plain click: send the nearest edge (or the only one) to the pointer, with the click spring.
      if (g.target === 'both') return
      const value = snap(valueAt(e.clientX, g))
      const edge = g.target
      const bounded = edge === 'a' ? clamp(value, min, range ? g.startB : max) : clamp(value, g.startA, max)
      const to = percentOf(bounded)
      clickTarget.current = { a: edge === 'a' ? to : null, b: edge === 'b' ? to : null }
      moveFill(edge === 'a' ? fillA : fillB, to, mt.sliderClick)
      if (edge === 'a') setPoints(bounded, g.startB)
      else setPoints(g.startA, bounded)
      releaseStretch()
      return
    }
    // The fills have been following the raw pointer; settle them onto the stepped values.
    moveFill(fillA, percentA, mt.sliderSettle)
    if (range) moveFill(fillB, percentB, mt.sliderSettle)
    releaseStretch()
  }

  // Shift held or released mid-drag shows the precision feedback straight away.
  useEffect(() => {
    if (!dragging || !precisionMode) return
    const sync = (e: globalThis.KeyboardEvent) => e.key === 'Shift' && setPrecision(e.type === 'keydown')
    window.addEventListener('keydown', sync)
    window.addEventListener('keyup', sync)
    return () => {
      window.removeEventListener('keydown', sync)
      window.removeEventListener('keyup', sync)
    }
  }, [dragging, precisionMode])

  const onDoubleClick = () => {
    if (disabled || !doubleClickReset) return
    const held = (['a', ...(range ? ['b'] : [])] as Which[]).filter(isLocked)
    if (held.length === (range ? 2 : 1)) return shake(...held)
    onInteractStart?.()
    // The fill is moved by the same value-following effect as any other change: liquid included.
    clickTarget.current = { a: null, b: null }
    const to = initial.current
    if (Array.isArray(to)) {
      // A locked end stays where it is; the other goes back, without crossing it.
      const na = lockState[0] ? a : Math.min(to[0], lockState[1] ? b : to[1])
      const nb = lockState[1] ? b : Math.max(to[1], lockState[0] ? a : to[0])
      setPoints(na, nb)
      if (held.length) shake(...held)
    } else setPoints(to, b)
  }

  // ---- Keyboard -------------------------------------------------------------------------------
  const onKey = (e: KeyboardEvent<HTMLDivElement>, which: Which) => {
    if (disabled || e.target instanceof HTMLInputElement) return
    if (isLocked(which) && (e.key.startsWith('Arrow') || e.key.startsWith('Page') || e.key === 'Home' || e.key === 'End' || (e.key === 'Enter' && editable))) {
      e.preventDefault()
      shake(which)
      return
    }
    if (e.key === 'Enter' && editable) {
      e.preventDefault()
      startEdit(which)
      return
    }
    const cur = which === 'a' ? a : b
    const lo = range && which === 'b' ? a : min
    const hi = range && which === 'a' ? b : max
    const big = step * 10
    const delta: Record<string, number> = {
      ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step,
      PageUp: big, PageDown: -big,
    }
    let next: number | undefined
    if (e.key in delta) next = snap(cur + (delta[e.key] ?? 0) * (e.shiftKey ? 10 : 1))
    else if (e.key === 'Home') next = lo
    else if (e.key === 'End') next = hi
    if (next === undefined) return
    e.preventDefault()
    onInteractStart?.()
    next = clamp(next, lo, hi)
    clickTarget.current = { a: null, b: null }
    if (which === 'a') setPoints(next, b)
    else setPoints(a, next)
  }

  // Imperative control: lets a demo move the fill every frame without re-rendering the Slider.
  const driven = useRef<number | null>(null)
  useImperativeHandle(controlRef, () => ({
    drive(target, options) {
      const pct = clamp(target, 0, 100)
      fillA.jump(pct)
      if (options?.teleport) edgeA.teleport(pct)
      const v = snap(min + (pct / 100) * span)
      driven.current = v
      shownA.set(v)
      trackRef.current?.setAttribute('aria-valuenow', String(v))
    },
    release() {
      const v = driven.current
      driven.current = null
      if (v !== null) setPoints(v, b)
    },
  }))

  // ---- Render ---------------------------------------------------------------------------------
  const active = (hovered || pressed) && !disabled
  const dodge = !range && active && (percentA < zones.left || percentA > zones.right)
  const text = (v: number) => (formatValue ? formatValue(v) : formatNumber(v, decimals, bipolar))
  const valueText = (v: number) => (unit ? `${text(v)} ${unit}` : text(v))
  // Reserve the widest number so the layout never shifts while digits roll.
  const chars = Math.max(formatNumber(min, decimals, bipolar).length, formatNumber(max, decimals, bipolar).length)

  const renderValue = (which: Which, layer: 'base' | 'overlay') => {
    const v = which === 'a' ? a : b
    const source = which === 'a' ? shownA : shownB
    const isEditing = layer === 'base' && editing === which
    const content = animatedNumbers && !formatValue
      ? <AnimatedNumber source={source} decimals={decimals} signed={bipolar} reduced={!!reduced} />
      : <span aria-hidden>{text(v)}</span>
    if (layer === 'overlay') return <span className={styles.val} style={{ minWidth: `${chars}ch` }}>{editing === which ? null : content}</span>
    return (
      <span
        className={styles.val}
        data-editable={editable && !disabled && !isLocked(which) ? '' : undefined}
        style={{ minWidth: `${chars}ch` }}
        // Editing must never start a drag, and a double click here is not the track's reset.
        onPointerDown={(e) => editable && e.stopPropagation()}
        onDoubleClick={(e) => { if (!editable) return; e.stopPropagation(); startEdit(which) }}
      >
        {isEditing ? (
          <input
            ref={inputRef}
            className={styles.input}
            style={{ width: `${Math.max(chars, draft.length)}ch` }}
            value={draft}
            inputMode="decimal"
            autoFocus
            aria-label={`${label}${range ? (which === 'a' ? ` ${edgeLabels.min}` : ` ${edgeLabels.max}`) : ''}`}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              e.stopPropagation()
              if (e.key === 'Enter') finishEdit(true, true)
              else if (e.key === 'Escape') finishEdit(false, true)
            }}
            onPointerDown={(e) => e.stopPropagation()}
            onBlur={() => finishEdit(true)}
          />
        ) : content}
      </span>
    )
  }

  // The slot is always reserved while locks exist, so toggling never moves the content.
  const renderLock = (which: Which, layer: 'base' | 'overlay') => {
    if (!lockUi) return null
    const on = isLocked(which)
    const Icon = on ? Lock : LockOpen
    const icon = <span className={styles.lockIcon} data-lock-icon={which} data-locked={on || undefined}><Icon size={12} strokeWidth={2} aria-hidden /></span>
    if (layer === 'overlay') return <span className={styles.lockSlot} aria-hidden>{icon}</span>
    // The text names the action and the handle, and flips with the state: "Lock minimum" / "Unlock minimum".
    const edge = range ? (which === 'a' ? edgeLabels.min : edgeLabels.max) : ''
    const action = `${on ? unlockLabel : lockLabel}${edge ? ` ${edge}` : ''}`
    return (
      <Tooltip.Root>
        <Tooltip.Trigger
          delay={300}
          render={
            <button
              type="button"
              className={styles.lockSlot}
              data-lock-button=""
              aria-pressed={on}
              aria-label={`${action} · ${label}`}
              onClick={() => toggleLock(which)}
              // The lock is a button of its own: it never starts a drag, a reset or an edit.
              onPointerDown={(e) => e.stopPropagation()}
              onDoubleClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
            />
          }
        >
          {icon}
        </Tooltip.Trigger>
        <Tooltip.Portal container={tipRoot}>
          <Tooltip.Positioner side="top" sideOffset={8} className={styles.lockTipPositioner}>
            <Tooltip.Popup className={`${scope.scope} ${styles.lockTip}`}>{action}</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    )
  }

  // Each lock closes its own value group: "250 🔓 – 750 € 🔓" in a range, "55 % 🔓" otherwise. The numbers sit in
  // fixed-width boxes, so a lock never moves when the digits change.
  const values = (layer: 'base' | 'overlay') => (
    <>
      {renderValue('a', layer)}
      {range && renderLock('a', layer)}
      {range && <><span className={styles.sep} aria-hidden>{'–'}</span>{renderValue('b', layer)}</>}
      {unit && <span className={styles.unit} aria-hidden>{unit}</span>}
      {renderLock(range ? 'b' : 'a', layer)}
    </>
  )

  const thumbProps = (which: Which) => ({
    role: 'slider' as const,
    tabIndex: disabled ? -1 : 0,
    'aria-label': `${label} ${which === 'a' ? edgeLabels.min : edgeLabels.max}`,
    'aria-valuemin': range && which === 'b' ? a : min,
    'aria-valuemax': range && which === 'a' ? b : max,
    'aria-valuenow': which === 'a' ? a : b,
    'aria-valuetext': valueText(which === 'a' ? a : b),
    'aria-disabled': disabled || undefined,
    'aria-readonly': isLocked(which) || undefined,
    onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => onKey(e, which),
  })

  return (
    <div
      {...nativeProps(native)}
      ref={mergeRefs(wrapperRef, forwardedRef)}
      className={className ? `${styles.wrapper} ${className}` : styles.wrapper}
      data-disabled={disabled || undefined}
      data-accent={accent || undefined}
      data-locked={allLocked || undefined}
    >
      <motion.div
        ref={trackRef}
        className={styles.track}
        style={{ width: trackWidth, x: trackX }}
        {...(range
          ? { role: 'group', 'aria-label': label }
          : {
              role: 'slider',
              tabIndex: disabled ? -1 : 0,
              'aria-label': label,
              'aria-valuemin': min,
              'aria-valuemax': max,
              'aria-valuenow': a,
              'aria-valuetext': valueText(a),
              'aria-disabled': disabled || undefined,
              'aria-readonly': lockState[0] || undefined,
              'aria-orientation': 'horizontal' as const,
              onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => onKey(e, 'a'),
            })}
        data-active={active || undefined}
        data-dragging={dragging || undefined}
        data-precision={precision || undefined}
        data-hover-feedback={hoverFeedback || undefined}
        data-contrast={dynamicContrast || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => finish(e, false)}
        onPointerCancel={(e) => finish(e, true)}
        onDoubleClick={onDoubleClick}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse') return
          setHovered(true)
          measureZones()
        }}
        onPointerLeave={() => setHovered(false)}
      >
        <svg className={styles.fill} aria-hidden>
          <motion.path d={fillPath} />
        </svg>
        {guides && (
          <span className={styles.guides} aria-hidden>
            {ticks.map((left) => <span key={left} className={styles.tick} style={{ left: `${left}%` }} />)}
          </span>
        )}
        {bipolar && <span className={styles.origin} style={{ left: `${originPct}%` }} aria-hidden />}

        <motion.div
          className={styles.handle}
          style={{ left: handleA }}
          initial={false}
          animate={{
            opacity: !active ? 0 : dodge ? 0.12 : dragging ? 0.9 : 0.55,
            scaleX: active ? 1 : 0.3,
            scaleY: dodge ? 0.7 : 1,
          }}
          transition={reduced ? { duration: 0 } : mt.sliderHandle}
        />
        {range && (
          <motion.div
            className={styles.handle}
            style={{ left: handleB }}
            initial={false}
            animate={{ opacity: !active ? 0 : dragging ? 0.9 : 0.55, scaleX: active ? 1 : 0.3 }}
            transition={reduced ? { duration: 0 } : mt.sliderHandle}
          />
        )}
        {range && (
          <>
            <motion.div ref={thumbA} className={styles.thumb} style={{ left: handleA }} {...thumbProps('a')} />
            <motion.div ref={thumbB} className={styles.thumb} style={{ left: handleB }} {...thumbProps('b')} />
          </>
        )}

        <div className={styles.layer}>
          <span ref={labelRef} className={styles.label}>{label}</span>
          {precisionMode && <span className={styles.precision} aria-hidden>0.1×</span>}
          <span ref={valueRef} className={styles.values}>{values('base')}</span>
        </div>
        {dynamicContrast && (
          <motion.div className={`${styles.layer} ${styles.layerOn}`} style={{ clipPath: fillClip }} aria-hidden>
            <span className={styles.label}>{label}</span>
            <span className={styles.values}>{values('overlay')}</span>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
