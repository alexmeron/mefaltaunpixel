import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Button } from '../Button'
import { CALENDAR_DEFAULTS as D, DAY_MS, defaultSelection, todayUtc, utcDay } from './Calendar.defaults'
import { CalendarEngine, selectionBounds } from './calendarEngine'
import type { CalendarLabels, MagmaCalendarProps } from './MagmaCalendar.types'
import styles from './MagmaCalendar.module.css'
import { useMotionProps } from '../../foundations/motionMode'
import { nativeProps } from '../_internal/props'

const LABELS: CalendarLabels = {
  previousMonth: 'Previous month', nextMonth: 'Next month', calendar: 'Calendar', clear: 'Clear', noDate: 'No date selected',
  chooseDate: 'Choose a date', chooseEnd: 'Choose an end date', dateSelected: 'Date selected', daysSelected: '{n} days selected', releaseToConfirm: '{n} days · Release to confirm',
}
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const EASE = 'cubic-bezier(.22,.75,.22,1)'
const ROW = 39

interface Sel { start: number | null; end: number | null; pending: boolean; hover: number | null; focus: number; dragging: boolean }
interface Gesture { pointer: number; anchor: number; x: number; y: number; moved: boolean; snapshot: Sel }

/**
 * Magma Calendar: Single Date and Date Range on a liquid surface. The physics (springs, organic connections, week
 * transfer, the single-date drop) live in CalendarEngine, ported one to one from the reference and kept outside React.
 */
export function MagmaCalendar(rawProps: MagmaCalendarProps) {
  const { ref: forwardedRef, ...native } = rawProps
  const props = useMotionProps('calendar', rawProps)
  const {
    mode = D.mode, organicConnections = D.organicConnections, weekTransfer = D.weekTransfer, liquidIndicator = D.liquidIndicator,
    dragToSelect = D.dragToSelect, monthTransition = D.monthTransition, variation = D.variation, tension = D.tension, viscosity = D.viscosity,
    slowMotion = D.slowMotion, defaultValue, onChange, locale = 'en-GB', flat = false, className,
  } = props
  const L = { ...LABELS, ...props.labels }

  const [initial] = useState(() => defaultValue ?? defaultSelection(mode))
  const [view, setView] = useState(() => { const d = new Date(initial.start ?? todayUtc()); return { year: d.getUTCFullYear(), month: d.getUTCMonth() } })
  const [sel, setSel] = useState<Sel>(() => ({ start: initial.start, end: initial.end, pending: false, hover: null, focus: initial.start ?? todayUtc(), dragging: false }))
  // Changing the mode collapses the selection to its start, as in the reference.
  const [seenMode, setSeenMode] = useState(mode)
  if (mode !== seenMode) { setSeenMode(mode); setSel((s) => ({ ...s, end: s.start, pending: false, hover: null, dragging: false })) }

  const grid = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLSpanElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const ranges = useRef<SVGGElement>(null)
  const ends = useRef<SVGGElement>(null)
  const buttons = useRef(new Map<number, HTMLButtonElement>())
  const engine = useRef<CalendarEngine | null>(null)
  const gesture = useRef<Gesture | null>(null)
  const suppressClick = useRef(false)
  const transition = useRef<{ old: HTMLElement; dir: number } | null>(null)
  const focusAfter = useRef<number | null>(null)
  const live = useRef({ sel, mode, organicConnections, weekTransfer, liquidIndicator, dragToSelect, monthTransition, variation, tension, viscosity, slowMotion, onChange })

  const today = useMemo(() => todayUtc(), [])
  const days = useMemo(() => {
    const first = utcDay(view.year, view.month, 1)
    const base = first - ((new Date(first).getUTCDay() + 6) % 7) * DAY_MS
    return { first, list: Array.from({ length: 42 }, (_, i) => base + i * DAY_MS) }
  }, [view])
  // The focused day must be on the grid.
  const focus = sel.focus >= days.list[0] && sel.focus <= days.list[41] ? sel.focus : days.first

  const fmt = useCallback((d: number, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { ...o, timeZone: 'UTC' }).format(new Date(d)), [locale])
  const weekdays = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const s = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }).format(new Date(utcDay(2024, 0, 1 + i))).replace('.', '')
    return s.charAt(0).toUpperCase() + s.slice(1, 2)
  }), [locale])

  const valid = sel.start !== null && (mode === 'single' || (!sel.pending && sel.end !== null))
  const bounds = selectionBounds({ mode, start: sel.start, end: sel.end, pending: sel.pending, hover: sel.hover })
  const count = bounds ? Math.round((bounds[1] - bounds[0]) / DAY_MS) + 1 : 0
  const summary = sel.start === null ? L.noDate
    : mode === 'single' || sel.pending ? fmt(sel.start, { day: 'numeric', month: 'short', year: 'numeric' })
      : `${fmt(sel.start, { day: 'numeric', month: 'short' })} – ${fmt(sel.end ?? sel.start, { day: 'numeric', month: 'short', year: 'numeric' })}`
  const hint = sel.pending ? (sel.dragging ? L.releaseToConfirm.replace('{n}', String(count)) : L.chooseEnd)
    : sel.start === null ? L.chooseDate : mode === 'range' ? L.daysSelected.replace('{n}', String(count)) : L.dateSelected

  // ---- Engine: created once, fed the latest props on every render ----
  useLayoutEffect(() => {
    live.current = { sel, mode, organicConnections, weekTransfer, liquidIndicator, dragToSelect, monthTransition, variation, tension, viscosity, slowMotion, onChange }
    engine.current?.wake()
  })
  // A layout effect declared before the month one below: the engine must exist when the first days are handed to it.
  useLayoutEffect(() => {
    if (!grid.current || !svg.current || !ranges.current || !ends.current) return
    const e = new CalendarEngine(grid.current, svg.current, ranges.current, ends.current, () => {
      const l = live.current
      return {
        mode: l.mode, start: l.sel.start, end: l.sel.end, pending: l.sel.pending, hover: l.sel.hover, organic: l.organicConnections, weeks: l.weekTransfer,
        indicator: l.liquidIndicator, variation: l.variation, tension: l.tension, viscosity: l.viscosity, slow: l.slowMotion,
      }
    })
    engine.current = e
    const ro = new ResizeObserver(() => e.wake())
    ro.observe(grid.current)
    return () => { ro.disconnect(); e.destroy(); engine.current = null }
  }, [])
  // A new month: new days for the engine, then the slide between the two, then the focus the keyboard asked for.
  useLayoutEffect(() => {
    engine.current?.setCells(days.list.flatMap((d) => { const el = buttons.current.get(d); return el ? [{ d, el }] : [] }))
    const t = transition.current
    transition.current = null
    if (t && grid.current) {
      const { old, dir } = t
      const slow = live.current.slowMotion ? 4 : 1, duration = 420 * slow
      const out = old.animate([{ transform: 'translateX(0)', opacity: 1 }, { transform: `translateX(${-dir * 100}%)`, opacity: 0.25 }], { duration, easing: EASE, fill: 'forwards' })
      grid.current.animate([
        { transform: `translateX(${dir * 100}%)`, opacity: 0.35, offset: 0 }, { transform: `translateX(${-dir * 1.6}%)`, opacity: 1, offset: 0.83 }, { transform: 'translateX(0)', opacity: 1, offset: 1 },
      ], { duration, easing: EASE })
      title.current?.animate([{ transform: `translateX(${dir * 8}px)`, opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], { duration: 280 * slow, easing: EASE })
      out.finished.then(() => old.remove()).catch(() => old.remove())
    }
    if (focusAfter.current !== null) { buttons.current.get(focusAfter.current)?.focus(); focusAfter.current = null }
  }, [days])
  useEffect(() => { const v = viewport.current; return () => { v?.querySelectorAll('[data-outgoing]').forEach((n) => n.remove()) } }, [])

  // ---- Selection ----
  const emit = (start: number | null, end: number | null) => live.current.onChange?.({ start, end })
  const choose = (d: number) => {
    const s = live.current.sel
    if (live.current.mode === 'single') { setSel({ start: d, end: d, pending: false, hover: null, focus: d, dragging: false }); emit(d, d) }
    else if (!s.pending) setSel({ start: d, end: null, pending: true, hover: null, focus: d, dragging: false })
    else {
      const start = Math.min(s.start ?? d, d), end = Math.max(s.start ?? d, d)
      setSel({ start, end, pending: false, hover: null, focus: d, dragging: false }); emit(start, end)
    }
  }
  const finishDrag = (cancel = false) => {
    const g = gesture.current
    if (!g) return
    gesture.current = null
    if (g.moved) {
      suppressClick.current = true
      window.setTimeout(() => { suppressClick.current = false }, 0)
      if (cancel) setSel(g.snapshot)
      else {
        const d = live.current.sel.hover ?? g.anchor
        const start = Math.min(g.anchor, d), end = Math.max(g.anchor, d)
        setSel({ start, end, pending: false, hover: null, focus: d, dragging: false }); emit(start, end)
      }
    }
    if (grid.current?.hasPointerCapture(g.pointer)) grid.current.releasePointerCapture(g.pointer)
  }
  const down = (e: PointerEvent<HTMLDivElement>) => {
    const l = live.current
    if (!l.dragToSelect || l.mode !== 'range' || e.button !== 0 || gesture.current || grid.current?.getAnimations().some((a) => a.playState === 'running')) return
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-date]')
    if (!el) return
    gesture.current = { pointer: e.pointerId, anchor: +(el.dataset.date ?? 0), x: e.clientX, y: e.clientY, moved: false, snapshot: l.sel }
  }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const g = gesture.current
    if (!g || g.pointer !== e.pointerId || !grid.current) return
    if (!g.moved) {
      if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < 5) return
      g.moved = true
      grid.current.setPointerCapture(e.pointerId)
      setSel((s) => ({ ...s, start: g.anchor, end: null, pending: true, hover: g.anchor, dragging: true }))
    }
    const r = grid.current.getBoundingClientRect()
    const col = clamp(Math.floor((e.clientX - r.left) / r.width * 7), 0, 6), row = clamp(Math.floor((e.clientY - r.top) / ROW), 0, 5)
    const d = days.list[row * 7 + col]
    setSel((s) => (s.hover === d && s.focus === d ? s : { ...s, hover: d, focus: d }))
  }
  const leave = () => {
    if (gesture.current && !gesture.current.moved) finishDrag(true)
    if (live.current.sel.pending && !gesture.current) setSel((s) => ({ ...s, hover: null }))
  }
  const dayKey = (e: KeyboardEvent<HTMLButtonElement>, d: number) => {
    const delta = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 } as Record<string, number>)[e.key]
    if (delta === undefined) return
    e.preventDefault()
    const next = d + delta * DAY_MS
    setSel((s) => ({ ...s, focus: next, hover: s.pending ? next : s.hover }))
    if (buttons.current.has(next)) buttons.current.get(next)?.focus()
    else { const n = new Date(next); focusAfter.current = next; setView({ year: n.getUTCFullYear(), month: n.getUTCMonth() }) }
  }
  const navigate = (delta: number) => {
    finishDrag(true)
    // The month that leaves is kept as a frozen copy that slides out while the new one slides in.
    if (live.current.monthTransition && !reduced() && grid.current && viewport.current) {
      // Like the reference: anything still sliding is dropped before the new slide starts.
      viewport.current.querySelectorAll('[data-outgoing]').forEach((n) => n.remove())
      grid.current.getAnimations().forEach((a) => a.cancel())
      title.current?.getAnimations().forEach((a) => a.cancel())
      const old = grid.current.cloneNode(true) as HTMLElement
      old.removeAttribute('data-draggable'); old.setAttribute('data-outgoing', ''); old.setAttribute('aria-hidden', 'true'); old.inert = true
      viewport.current.appendChild(old)
      transition.current = { old, dir: delta }
    }
    const n = new Date(utcDay(view.year, view.month + delta, 1))
    setView({ year: n.getUTCFullYear(), month: n.getUTCMonth() })
    setSel((s) => ({ ...s, hover: null }))
  }
  const clear = () => { finishDrag(true); setSel((s) => ({ ...s, start: null, end: null, pending: false, hover: null, dragging: false })); emit(null, null) }

  return (
    <div
      {...nativeProps(native, ['onKeyDown'])} ref={forwardedRef}
      className={className ? `${styles.root} ${className}` : styles.root} data-flat={flat ? '' : undefined}
      onKeyDown={(e) => {
        native.onKeyDown?.(e)
        if (e.key !== 'Escape') return
        if (gesture.current) finishDrag(true)
        else if (sel.pending) setSel((s) => ({ ...s, end: s.start, pending: false, hover: null }))
      }}
    >
      <div className={styles.calendar}>
        <div className={styles.header}>
          <span ref={title} className={styles.month}>{fmt(days.first, { month: 'long', year: 'numeric' })}</span>
          <div className={styles.nav}>
            <Button iconOnly variant="ghost" size="sm" aria-label={L.previousMonth} onClick={() => navigate(-1)}><ChevronLeft aria-hidden /></Button>
            <Button iconOnly variant="ghost" size="sm" aria-label={L.nextMonth} onClick={() => navigate(1)}><ChevronRight aria-hidden /></Button>
          </div>
        </div>
        <div className={styles.week} aria-hidden>{weekdays.map((w, i) => <span key={i}>{w}</span>)}</div>
        <div ref={viewport} className={styles.viewport}>
          <div
            ref={grid} className={styles.days} role="group" aria-label={L.calendar} data-draggable={dragToSelect && mode === 'range' ? '' : undefined}
            onPointerDown={down} onPointerMove={move} onPointerUp={(e) => { if (gesture.current?.pointer === e.pointerId) finishDrag() }}
            onPointerCancel={() => finishDrag(true)} onLostPointerCapture={() => finishDrag(true)} onPointerLeave={leave}
          >
            <svg ref={svg} className={styles.liquid} aria-hidden><g ref={ranges} className={styles.ranges} /><g ref={ends} className={styles.ends} /></svg>
            {days.list.map((d) => {
              const inside = !!bounds && d >= bounds[0] && d <= bounds[1]
              return (
                <button
                  key={d} ref={(el) => { if (el) buttons.current.set(d, el); else buttons.current.delete(d) }} type="button" className={styles.day} data-date={d}
                  data-outside={new Date(d).getUTCMonth() !== view.month ? '' : undefined} data-today={d === today ? '' : undefined} data-inrange={inside ? '' : undefined}
                  aria-pressed={inside} tabIndex={d === focus ? 0 : -1} aria-label={fmt(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                  onClick={() => { if (!suppressClick.current) choose(d) }}
                  onPointerEnter={() => { if (sel.pending && !gesture.current) setSel((s) => ({ ...s, hover: d })) }}
                  onKeyDown={(e) => dayKey(e, d)}
                >{new Date(d).getUTCDate()}</button>
              )
            })}
          </div>
        </div>
        <div className={styles.footer} data-visible={valid ? '' : undefined} aria-hidden={!valid} inert={!valid}>
          <div className={styles.footerBody}>
            <div className={styles.footerInner}>
              <div><div className={styles.selection} aria-live="polite">{summary}</div><div className={styles.hint}>{hint}</div></div>
              <Button variant="ghost" size="sm" onClick={clear}>{L.clear}</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
