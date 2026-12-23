import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { useControllable } from '../_internal/useControllable'
import { TABS_PRESETS, dragShape, indicatorFrame, indicatorPath, runLength, type TabsTuning, type TabsShape } from './tabsPhysics'
import type { TabsProps } from './Tabs.types'
import styles from './Tabs.module.css'
import { useMotionProps } from '../../foundations/motionMode'
import { nativeProps } from '../_internal/props'

/** Past this much travel (px) a press on the indicator becomes a drag. */
const DRAG_THRESHOLD = 4
/** Slow motion multiplier of the reference. */
const SLOW = 3.5

export function Tabs(rawProps: TabsProps) {
  const { ref: forwardedRef, ...native } = rawProps
  const {  items,
  value: valueProp,
  defaultValue,
  onValueChange,
  variant = 'underline',
  preset = 'magma',
  accent = false,
  slow = false,
  'aria-label': ariaLabel,
  className,
  ...overrides
} = useMotionProps('tabs', rawProps)
  const valueRef = useRef(valueProp ?? defaultValue ?? items[0]?.value)
  const [value, setValue] = useControllable(valueProp, defaultValue ?? items[0]?.value, onValueChange ? (v) => onValueChange(v, valueRef.current) : undefined)
  const index = Math.max(0, items.findIndex((i) => i.value === value))

  const cfgObj: TabsTuning = { ...TABS_PRESETS[variant][preset], ...(overrides as Partial<TabsTuning>) }
  const cfg = useRef({ cfg: cfgObj, variant, slow, items })
  useLayoutEffect(() => { cfg.current = { cfg: cfgObj, variant, slow, items } })

  const rootRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const live = useRef({
    active: index,
    frame: 0,
    current: { l: 4, r: 85, p: 0, dir: 1, phase: 0 } as TabsShape,
    drag: null as null | { id: number; x: number; last: number; src: TabsShape; moved: boolean; scale: number },
    ignore: false,
  })

  // Everything below reads refs only, so each function is created once and can sit in dependency lists.
  // Layout coordinates (offset*), not screen rectangles: they stay right under any transform or scale of an ancestor.
  const box = useCallback((i: number) => {
    const el = Array.from(rootRef.current?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [])[i]
    return el ? { l: el.offsetLeft, r: el.offsetLeft + el.offsetWidth } : { l: 4, r: 85 }
  }, [])

  /** The reference's draw(), straight into the DOM. */
  const draw = useCallback((shape: TabsShape) => {
    const root = rootRef.current
    if (!root) return
    const { cfg: c, variant: v } = cfg.current
    const d = indicatorPath(v, c, shape, root.clientWidth, root.clientHeight)
    live.current.current = shape
    pathRef.current?.setAttribute('d', d)
    if (overlayRef.current) overlayRef.current.style.clipPath = v === 'underline' ? '' : `path('${d}')`
  }, [])

  /** The reference's select(): moves the indicator to tab `i`. */
  const go = useCallback((i: number, instant = false) => {
    const L = live.current
    cancelAnimationFrame(L.frame)
    L.active = i
    const dst = box(i)
    const src = { ...L.current }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (instant || reduced) return draw({ l: dst.l, r: dst.r, p: 0, dir: 1, phase: 0 })
    const { cfg: c, variant: v, slow: s } = cfg.current
    const start = performance.now(), duration = c.duration * (s ? SLOW : 1)
    const tick = (now: number) => {
      const raw = (now - start) / duration
      draw(indicatorFrame(v, c, src, dst, raw))
      if (raw < runLength(v)) L.frame = requestAnimationFrame(tick)
      else draw({ l: dst.l, r: dst.r, p: 0, dir: L.current.dir, phase: 0 })
    }
    L.frame = requestAnimationFrame(tick)
  }, [box, draw])

  // First paint, and any change of variant or accent: snap to the active tab.
  useLayoutEffect(() => { go(live.current.active, true) }, [go, variant, accent])

  // A change that did not come from here (a controlled value): animate to it.
  useLayoutEffect(() => {
    valueRef.current = value
    if (live.current.active !== index) go(index)
  }, [go, index, value])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const L = live.current
    const observer = new ResizeObserver(() => go(L.active, true))
    observer.observe(root)
    return () => { observer.disconnect(); cancelAnimationFrame(L.frame) }
  }, [go])

  const select = useCallback((next: string) => {
    const i = cfg.current.items.findIndex((t) => t.value === next)
    if (i < 0) return
    go(i)
    setValue(next)
  }, [go, setValue])

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const L = live.current
    L.ignore = false
    if (e.button !== 0 || !e.isPrimary) return
    const rect = e.currentTarget.getBoundingClientRect()
    const scale = rect.width / e.currentTarget.offsetWidth || 1
    const x = (e.clientX - rect.left) / scale
    if (x < L.current.l || x > L.current.r) return
    L.drag = { id: e.pointerId, x: e.clientX, last: e.clientX, src: { ...L.current }, moved: false, scale }
  }
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const L = live.current, g = L.drag
    if (!g || g.id !== e.pointerId) return
    const dx = (e.clientX - g.x) / g.scale
    if (!g.moved && Math.abs(dx) < DRAG_THRESHOLD) return
    if (!g.moved) { g.moved = true; e.currentTarget.setPointerCapture(e.pointerId); cancelAnimationFrame(L.frame) }
    const v = (e.clientX - g.last) / g.scale
    g.last = e.clientX
    draw(dragShape(cfg.current.variant, L.current, g.src, dx, v, e.currentTarget.clientWidth))
  }
  const release = useCallback((e: PointerEvent | React.PointerEvent, cancel: boolean) => {
    const L = live.current, g = L.drag
    if (!g || g.id !== e.pointerId) return
    L.drag = null
    if (!g.moved) return
    L.ignore = true
    // Snap to the nearest tab.
    const center = (L.current.l + L.current.r) / 2
    const distances = cfg.current.items.map((_, i) => { const a = box(i); return Math.abs((a.l + a.r) / 2 - center) })
    const nearest = cancel ? L.active : distances.indexOf(Math.min(...distances))
    select(cfg.current.items[nearest].value)
  }, [box, select])
  useEffect(() => {
    const up = (e: PointerEvent) => release(e, false)
    window.addEventListener('pointerup', up)
    return () => window.removeEventListener('pointerup', up)
  }, [release])

  // A drag already decided the tab: the click that follows must not select again.
  const onClickCapture = (e: React.MouseEvent) => {
    if (live.current.ignore && e.detail) { e.stopPropagation(); e.preventDefault() }
    live.current.ignore = false
  }

  return (
    <BaseTabs.Root {...nativeProps(native)} ref={forwardedRef} value={value} onValueChange={(v) => select(String(v))}>
      <BaseTabs.List
        ref={rootRef}
        activateOnFocus
        aria-label={ariaLabel}
        className={className ? `${styles.track} ${className}` : styles.track}
        data-variant={variant}
        data-accent={accent || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerCancel={(e) => release(e, true)}
        onClickCapture={onClickCapture}
      >
        <svg className={styles.svg} aria-hidden><path ref={pathRef} className={styles.path} /></svg>
        {items.map((t) => <BaseTabs.Tab key={t.value} value={t.value} className={styles.tab}>{t.label}</BaseTabs.Tab>)}
        <div ref={overlayRef} className={styles.overlay} aria-hidden>
          {items.map((t) => <span key={t.value} className={styles.copy}>{t.label}</span>)}
        </div>
      </BaseTabs.List>
    </BaseTabs.Root>
  )
}
